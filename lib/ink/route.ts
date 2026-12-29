import { STEPS, type HEADINGS, type IconName } from "@/data/portfolio";
import { P, clamp, dist, docRect, f1, lerp, toPath, type Pt } from "./geometry";
import { planWrite, type WritePlan } from "./writing";

type OnProgress = (p: number, color: string) => void;
interface Base {
  id: string; start: Pt; end: Pt; len: number; on?: OnProgress;
  /** Slice of the virtual scroll line, and the progress last shown (-1: never). */
  s: number; e: number; p: number;
}
export type InkPiece = Base & { kind: "ink"; el: SVGPathElement; n: number; at: (l: number) => Pt; thread: boolean; map?: number[] };
export type WritePiece = Base & { kind: "write"; plan: WritePlan };
export type MovePiece = Base & { kind: "move" };
export type Piece = InkPiece | WritePiece | MovePiece;
type Way = Pt & { loop?: number };

const ICONS: Record<IconName, string[]> = {
  talk: ["M20 18 L50 18", "M20 27 L40 27", "M8 10 Q8 4 14 4 L56 4 Q62 4 62 10 L62 34 Q62 40 56 40 L28 40 L16 52 L18 40 L14 40 Q8 40 8 34 Z"],
  sketch: ["M10 50 L14 36 L46 4 L58 16 L26 48 Z", "M40 10 L52 22", "M34 57 C44 50 54 60 66 52"],
  build: ["M10 8 L60 8 L60 42 L10 42 Z", "M3 50 L67 50", "M26 18 L18 25 L26 32", "M44 18 L52 25 L44 32", "M38 16 L32 34"],
  launch: ["M35 4 C48 14 50 30 44 42 L26 42 C20 30 22 14 35 4 Z", "M40 22 A5 5 0 1 1 30 22 A5 5 0 1 1 40 22", "M26 34 L16 44 L26 44", "M44 34 L54 44 L44 44", "M30 48 L28 56", "M35 48 L35 58", "M40 48 L42 56"],
};
const HEART = "M20 34C8 25 2 18 2 10C2 4 7 1 11 1C15 1 18.500 4 20 9C21.500 4 25 1 29 1C34 1 38 4 38 10C38 18 31 26 20 34";
const STROKE = 2.6;

const $ = (s: string, r: ParentNode = document) => r.querySelector<HTMLElement>(s)!;
const $$ = (s: string, r: ParentNode = document) => [...r.querySelectorAll<HTMLElement>(s)];

/**
 * Measures the page and lays out everything the pen does while scrolling, from `start` (the end of the hero swoosh)
 * to the heart by the contact button. Call it with the `measure` class on <html>, so transforms don't skew the boxes.
 */
export function buildRoute(svg: SVGSVGElement, start: Pt, W: number, H: number): Piece[] {
  const pieces: Piece[] = [], phone = W <= 700, R = phone ? 20 : 30;
  let pen = start, seed = 7;
  const wob = () => { seed = (seed * 16807) % 2147483647; return (seed / 2147483647) * 2 - 1; }; // same wobble on every visit

  function add<T extends Piece>(o: T): T { pieces.push(o); pen = o.end; return o; }
  const base = (kind: string, a: Pt, b: Pt, len: number, on?: OnProgress): Base => ({ id: pieces.length + kind, start: a, end: b, len, on, s: 0, e: 0, p: -1 });

  function move(to: Pt) { add<MovePiece>({ ...base("move", pen, to, dist(pen, to)), kind: "move" }); }

  function ink(d: string, o: { x?: number; y?: number; k?: number; thread?: boolean; on?: OnProgress } = {}) {
    const { x = 0, y = 0, k = 1 } = o, el = document.createElementNS("http://www.w3.org/2000/svg", "path");
    el.setAttribute("d", d); el.style.strokeWidth = String(STROKE / k);
    if (k !== 1 || x || y) el.setAttribute("transform", `translate(${x} ${y}) scale(${k})`);
    svg.append(el);
    const n = el.getTotalLength(), at = (l: number) => { const q = el.getPointAtLength(l); return P(x + q.x * k, y + q.y * k); };
    el.style.strokeDasharray = `${n} ${n + 9}`;
    const a = at(0);
    if (dist(pen, a) > 3) move(a);
    return add<InkPiece>({ ...base("ink", a, at(n), n * k, o.on), kind: "ink", el, n, at, thread: !!o.thread });
  }

  function write(name: keyof typeof HEADINGS | `step${number}`, on?: OnProgress) {
    const plan = planWrite($(`[data-write=${name}]`));
    if (dist(pen, plan.start) > 3) move(plan.start);
    return add<WritePiece>({ ...base("write", plan.start, plan.end, plan.len, on), kind: "write", plan });
  }

  /** A loose line through points. A point with a loop radius gets one loop-de-loop there. */
  function thread(list: Way[]) {
    const p = [pen];
    list.forEach((q, i) => {
      if (!q.loop) { p.push(q); return; }
      const b = list[i + 1] ?? q, a = p[p.length - 1], m = dist(a, b) || 1, t = P((b.x - a.x) / m, (b.y - a.y) / m);
      const side = t.x < 0 ? 1 : -1, n = P(-t.y * side, t.x * side), r = q.loop;
      for (let j = 0; j <= 6; j++) {
        const g = (j / 6) * 2 * Math.PI, along = r * Math.sin(g) + (j / 6 - 0.5) * r * 0.9, out = r * (1 - Math.cos(g));
        p.push(P(q.x + n.x * out + t.x * along, q.y + n.y * out + t.y * along));
      }
    });
    const o = ink(toPath(p.map((q) => P(clamp(q.x, 6, W - 6), q.y))), { thread: true });
    // Pace the line by how far it goes down, so the pen keeps level with the scroll.
    const n = Math.max(20, Math.ceil(o.n / 6)), map = [0];
    let last = o.at(0);
    for (let i = 1; i <= n; i++) { const q = o.at((o.n * i) / n); map.push(map[i - 1] + Math.max(0, q.y - last.y) + 0.14 * dist(q, last)); last = q; }
    o.map = map;
  }

  /** Points that sway down a clear lane between x0 and x1. */
  function lane(x0: number, x1: number, y0: number, y1: number, prefer: number) {
    const amp = clamp((x1 - x0) / 2, 1, 32), mid = clamp(prefer, x0 + amp, Math.max(x0 + amp, x1 - amp)), n = Math.max(1, Math.round((y1 - y0) / 150));
    return Array.from({ length: n + 1 }, (_, i) => P(mid + (i % 2 ? -1 : 1) * amp * (0.75 + 0.25 * wob()), lerp(y0, y1, i / n)));
  }

  /** A hand-drawn ring: 1.12 turns, a slow wobble, and a tail that lands just outside where it began. */
  function ring(cx: number, cy: number, rx: number, ry: number, dir: number) {
    const f = wob() * 3, a0 = -Math.PI / 2 + dir * 0.12;
    return Array.from({ length: 33 }, (_, j) => {
      const u = j / 32, a = a0 + dir * u * 1.12 * 2 * Math.PI;
      const w = 1 + 0.026 * Math.sin(2 * a + f) + 0.014 * Math.sin(3 * a + f * 2) + 0.06 * clamp((u - 0.62) / 0.38, 0, 1);
      return P(cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w);
    });
  }

  /** Into a section: loop at `loopX` in the clear strip above it, then down the left side and in from the left. */
  function enter(id: "about" | "process" | "work" | "experience" | "contact", loopX: (left: number) => number, before: Pt[]) {
    const top = docRect($(`#${id}`)).t, kick = docRect($(`#${id} .kicker`)).t, plan = planWrite($(`[data-write=${id}]`));
    const l = plan.lines[0].l, y = plan.start.y, m = Math.min(58, l - 8);
    thread([...before, { ...P(loopX(l), lerp(top, kick, 0.61)), loop: R },
      P(l - m * 0.75, kick - (phone ? 26 : 34)), P(l - m, lerp(kick, y, 0.55)), P(l - Math.min(14, m * 0.4), y)]);
  }
  const fades = (sel: string): OnProgress => { const els = $$(sel); return (p) => els.forEach((e) => e.classList.toggle("on", p >= 0.35)); };
  const topOf = (id: string) => docRect($(`#${id}`)).t;

  /* Hero to About */
  {
    const clear = Math.min(...[".headline", ".sub", ".acts", ".hint"].map((s) => docRect($(s)).l));
    const way = lane(9, Math.max(13, clear - 22), pen.y + 70, topOf("about") - 30, pen.x - 70), x = way[way.length - 1].x;
    enter("about", (l) => lerp(x, l, 0.35) + (phone ? 46 : 0), way);
    write("about", fades("#about .fade"));
  }
  /* About to Process */
  {
    const textR = Math.max(...[$(".about-body p"), ...$$(".pills li")].map((e) => docRect(e).r));
    const y0 = Math.max(pen.y + (phone ? 30 : 70), docRect($(".about-body")).t + (phone ? -14 : 20));
    const way = lane(textR + (phone ? 8 : 34), W - 9, y0, topOf("process") - 10, textR + 190), x = way[way.length - 1].x;
    enter("process", (l) => lerp(l, x, 0.5), way);
    write("process", fades("#process>.kicker"));
  }
  /* The four steps */
  $$(".step").forEach((el, i) => {
    const num = docRect($(".num", el)), icon = docRect($(".icon", el)), from = pen;
    const dx = num.cx - from.x, dir = dx < 0 ? -1 : 1;
    const loop = ring(num.cx, num.cy, Math.max(num.w / 2, phone ? 26 : 34) + (phone ? 20 : 22), num.h / 2 + 16, dir), s = loop[0], dy = s.y - from.y;
    if (!i) thread([P(from.x + (phone ? 26 : 46), from.y + (phone ? 40 : 56)), { ...P(lerp(s.x, from.x, phone ? 0.6 : 0.55), docRect(el).t - (phone ? 34 : 42)), loop: phone ? 18 : 25 }, P(s.x + 54, s.y - 13), s]);
    else if (phone) thread([P(from.x + 48, from.y + 20), { ...P(lerp(from.x, s.x, 0.5) + 58, from.y + dy * 0.6), loop: R }, P(s.x + 40, s.y - 9), s]);
    else if (Math.abs(dx) < 260) thread([P(from.x + 48, from.y + dy * 0.3), { ...P(from.x + 22, from.y + dy * 0.72), loop: Math.min(18, dy * 0.2) }, P(s.x - dir * 48, s.y - 15), s]);
    else thread([P(from.x + 18, from.y + dy * 0.36), { ...P(lerp(from.x, s.x, 0.68), from.y + dy * 0.62), loop: Math.min(24, dy * 0.24) }, P(s.x - dir * 76, s.y - 14), s]);
    ink(toPath(loop));
    const line = $("p", el);
    write(`step${i}`, (p) => line.classList.toggle("on", p >= 0.35));
    for (const d of ICONS[STEPS[i].icon]) ink(d, { x: icon.l, y: icon.t, k: 2 });
    move(P(icon.r + 4, icon.b - 4));
  });
  /* Process to Work, and a tick for each card */
  {
    const x = pen.x;
    enter("work", (l) => lerp(l, x, phone ? 0.55 : 0.38), [P(pen.x + (phone ? 60 : 22), pen.y + 44)]);
    const { lines } = write("work", fades("#work>.kicker")).plan, L = lines[lines.length - 1], y = L.y1 + L.h * 0.47, q = (L.r - L.l) / 4;
    ink(toPath([P(L.l - 4, y + 3), P(L.l + q, y - 2), P(L.l + 2 * q, y + 4), P(L.l + 3 * q, y - 1), P(L.r + 10, y + 2)]));
    for (const card of $$(".card")) {
      const c = docRect($(".photo", card)), tx = c.r - 6, ty = c.t - 12;
      ink(toPath([P(tx - 32, ty - 16), P(tx - 25, ty - 9), P(tx - 20, ty), P(tx - 11, ty - 18), P(tx + 4, ty - 36)]), {
        on: (p, color) => { card.classList.toggle("on", p > 0.15); if (p > 0) card.style.setProperty("--c", color); },
      });
    }
  }
  /* Work to Experience: one line down the side, a small ring at each job */
  {
    const right = Math.max(...$$(".card").map((e) => docRect(e).r));
    const way = lane(right + (phone ? 8 : 16), W - 9, pen.y + 70, topOf("experience") - 6, right + 66), x = way[way.length - 1].x;
    enter("experience", (l) => lerp(l, x, 0.5), way);
    write("experience", fades("#experience>.kicker"));
    $$(".job").forEach((el, i) => {
      const box = docRect(el), px = box.l + 10, y = box.t + 14, from = pen;
      if (!i) thread([P(from.x + (phone ? 20 : 46), from.y + 44), { ...P(lerp(px, from.x, 0.5), box.t - (phone ? 46 : 58)), loop: phone ? 14 : 20 }, P(px + 26, y - 34), P(px, y - 11)]);
      else thread([P(px + 7 * wob(), lerp(from.y, y, 0.35)), P(px + 7 * wob(), lerp(from.y, y, 0.7)), P(px, y - 11)]);
      ink(toPath(ring(px, y, 10, 10, 1)), { on: (p) => el.classList.toggle("on", p >= 0.2) });
    });
    write("wins", fades(".wins, #experience .acts"));
  }
  /* Experience to Contact: arrow, ring, heart, seal */
  {
    const right = Math.max(...$$(".wins, #experience .btn").map((e) => docRect(e).r));
    const way = lane(right + (phone ? 8 : 16), W - 9, pen.y + 70, topOf("contact") - 6, right + 66), x = way[way.length - 1].x;
    enter("contact", (l) => lerp(l, x, 0.5), way);
    write("contact", fades("#contact .kicker, #mail, .socials, .support"));
    const b = docRect($("#mail")), tip = P(b.cx + b.w * 0.16, b.t - 32), sx = Math.min(pen.x + (phone ? 34 : 74), W - 14), tail = P(tip.x + (phone ? 30 : 52), tip.y - 24);
    ink(toPath([P(pen.x + 8, pen.y), P(sx, pen.y + 26), P(lerp(sx, tail.x, 0.6), lerp(pen.y + 26, tail.y, 0.75)), tail, tip]));
    const a = Math.atan2(tip.y - tail.y, tip.x - tail.x) + 0.25, wing = (g: number) => `${f1(tip.x - 15 * Math.cos(a + g))} ${f1(tip.y - 15 * Math.sin(a + g))}`;
    ink(`M${wing(0.55)}L${f1(tip.x)} ${f1(tip.y)}L${wing(-0.55)}`);
    ink(toPath(ring(b.cx, b.cy, Math.min(b.w / 2 + 36, W / 2 - 12), b.h / 2 + 20, 1)));
    const heart = docRect($(".heart")), seal = document.querySelector(".seal")!;
    ink(HEART, { x: heart.l, y: heart.t, k: heart.w / 40, on: (p) => seal.classList.toggle("on", p >= 1) });
  }

  /* Give every piece its slice of scroll, laid end to end. */
  let end = 0;
  for (const o of pieces) {
    const dy = Math.max(0, o.end.y - o.start.y), travels = (o.kind === "move" && dy >= 120) || (o.kind === "ink" && o.thread);
    let budget: number;
    if (o.kind === "write") budget = o.len * 0.17;
    else if (travels || (o.kind === "ink" && dy > o.len * 0.4)) budget = dy * 0.72 + 10;
    else if (o.kind === "move") budget = Math.min(12, o.len * 0.06);
    else budget = o.len * 0.08 + dy * 0.6;
    o.s = Math.max(end, o.start.y - 60);
    if (o.s - o.start.y > 0.08 * H) budget *= 0.6; // fallen behind: write a bit faster
    o.e = o.s + Math.max(budget, 0.5);
    if (travels) o.e = Math.max(o.e, o.end.y - 0.15 * H); // never run off the bottom of the window
    end = o.e;
  }
  return pieces;
}
