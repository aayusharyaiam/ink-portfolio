import { INKS } from "@/data/portfolio";
import { gsap } from "@/lib/gsap";
import { P, clamp, dist, docRect, ease, hop, lerp, type Pt } from "./geometry";
import { buildRoute, type Piece } from "./route";
import { HeroWord, nibSlice } from "./word";
import { planWrite, showWrite, type PenTarget } from "./writing";

/** The pen drawing: its box, the nib tip inside it, and how far it leans. For a photo pen, swap FountainPen and change these. */
const PEN = { w: 44, h: 300, tipX: 22, tipY: 300, angle: 32 };

interface Doodle { color: string; points: Pt[] }

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const $$ = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];
/** An easing step of k per 60 Hz frame, adjusted for the real frame time. */
const per = (k: number, dt: number) => 1 - Math.pow(1 - k, dt / 16.67);

function savedInk() {
  try { return clamp(Number(localStorage.getItem("ink")) || 0, 0, INKS.length - 1) | 0; } catch { return 0; }
}

/** Starts the pen on the current page. Returns a function that stops it and removes everything it added. */
export function startInk(): () => void {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement, svg = $<SVGSVGElement>("#ink"), hero = $("#hero"), clearBtn = $("#clear"), bottle = $("#bottle");
  const abort = new AbortController(), { signal } = abort;
  const timers = new Set<ReturnType<typeof setTimeout>>();
  const later = (fn: () => void, ms: number) => { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); return id; };

  /* ---------- ink colour ---------- */
  let inkIndex = savedInk(), ink = INKS[inkIndex].hex;
  function setInk(i: number) {
    inkIndex = i; ink = INKS[i].hex;
    root.style.setProperty("--ink", ink);
    $$("#bottle .b").forEach((b) => { b.style.fill = ink; });
    bottle.setAttribute("aria-label", `Dip the pen to change the ink. Now ${INKS[i].name}.`);
    try { localStorage.setItem("ink", String(i)); } catch { /* private mode */ }
  }
  setInk(inkIndex);

  /* ---------- the route ---------- */
  const word = new HeroWord($<HTMLCanvasElement>("#word"), ink);
  const colors: Record<string, string> = {}; // each piece keeps the ink it was started with
  let pieces: Piece[] = [], rest = P(0, 0), cur = 0, H = innerHeight, W = root.clientWidth, maxScroll = 0, built = 0;

  function build() {
    root.classList.add("measure");
    svg.style.display = "none";
    W = root.clientWidth; H = innerHeight;
    word.resize(); sizeDoodle();
    const height = document.body.offsetHeight;
    built = height; maxScroll = height - H;
    svg.setAttribute("width", String(W)); svg.setAttribute("height", String(height)); svg.setAttribute("viewBox", `0 0 ${W} ${height}`);
    svg.replaceChildren(); svg.style.display = "";
    rest = word.end("swoosh");
    pieces = buildRoute(svg, rest, W, H);
    root.classList.remove("measure");
    cur = target(); render();
  }

  /** The scroll position on the virtual line the pieces are laid along. */
  function target() {
    if (reduced) return Infinity;
    if (scrollY < 2) return pieces[0].s - 1;
    return Math.max(scrollY + 0.62 * H, pieces[pieces.length - 1].e - (maxScroll - 20 - scrollY) * 2.5);
  }

  /** Shows every piece at its own progress. Returns where the pen belongs. */
  function render(): PenTarget {
    let pen: PenTarget = { q: rest, lift: 1 };
    for (const o of pieces) {
      const p = clamp((cur - o.s) / (o.e - o.s), 0, 1);
      if (p === 0 && o.p === 0) continue;
      if (p === 1 && o.p === 1) { pen = { q: o.end, lift: 1 }; continue; }
      if (p === 0) delete colors[o.id]; else colors[o.id] ??= ink;
      const color = colors[o.id];
      let at: PenTarget;
      if (o.kind === "write") at = showWrite(o.plan, p, color);
      else if (o.kind === "move") at = { q: hop(o.start, o.end, ease(p), Math.min(28, o.len * 0.15)), lift: 1 };
      else {
        let l = p * o.n;
        if (o.map && p < 1) {
          const m = o.map, goal = p * m[m.length - 1];
          let a = 0, b = m.length - 1;
          while (b - a > 1) { const c = (a + b) >> 1; if (m[c] <= goal) a = c; else b = c; }
          l = (o.n * (a + (goal - m[a]) / (m[b] - m[a] || 1))) / (m.length - 1);
        }
        o.el.style.visibility = p > 0 ? "visible" : "hidden";
        o.el.style.strokeDashoffset = String(o.n - l);
        if (p > 0) o.el.style.stroke = color;
        at = { q: p >= 1 ? o.end : o.at(l), lift: 0 };
      }
      o.on?.(p, color);
      if (p >= 1) pen = { q: o.end, lift: 1 }; else if (p > 0) pen = at;
      o.p = p;
    }
    return pen;
  }

  /* ---------- the pen ---------- */
  const penEl = $("#pen"), penSvg = $<SVGSVGElement>("#pen svg"), pos = { x: 0, y: 0, lift: 1, tilt: 0, grip: 0 };
  let scale = 1, shown = "";
  function sizePen() {
    const h = innerWidth <= 700 ? 150 : innerWidth < 1100 ? 190 : 240;
    scale = h / PEN.h;
    Object.assign(penSvg.style, { width: `${PEN.w * scale}px`, height: `${h}px`, left: `${-PEN.tipX * scale}px`, top: `${-PEN.tipY * scale}px`, transformOrigin: `${PEN.tipX * scale}px ${PEN.tipY * scale}px` });
  }
  function placePen(t: PenTarget, dt: number) {
    // In the air the pen glides 55% of the way each frame. On paper it takes hold within a few frames, so nib and ink never part.
    pos.grip = t.lift ? 0 : Math.min(1, pos.grip + dt / 80);
    const k = t.exact ? 1 : Math.max(per(0.55, dt), pos.grip), ox = pos.x;
    pos.x = lerp(pos.x, t.q.x, k); pos.y = lerp(pos.y, t.q.y, k);
    pos.lift = lerp(pos.lift, t.lift, per(0.28, dt)); if (Math.abs(pos.lift - t.lift) < 0.004) pos.lift = t.lift;
    pos.tilt = lerp(pos.tilt, clamp(((pos.x - ox) / dt) * 9, -9, 9), per(0.1, dt)); if (Math.abs(pos.tilt) < 0.02) pos.tilt = 0;
    const L = pos.lift, dip = t.dip ?? 0, key = `${pos.x.toFixed(2)} ${pos.y.toFixed(2)} ${L.toFixed(3)} ${pos.tilt.toFixed(2)} ${dip}`;
    if (key === shown) return;
    shown = key;
    penEl.style.transform = `translate(${pos.x.toFixed(2)}px,${(pos.y - 12 * L).toFixed(2)}px)`;
    penEl.style.filter = `drop-shadow(${(2 + 13 * L).toFixed(1)}px ${(2 + 21 * L).toFixed(1)}px ${(1.5 + 8 * L).toFixed(1)}px rgba(32,28,40,${(0.46 - 0.24 * L).toFixed(3)}))`;
    penEl.style.clipPath = dip > 0 ? `polygon(-500px -500px,500px -500px,500px ${-dip}px,-500px ${-dip}px)` : "";
    penSvg.style.transform = `rotate(${(PEN.angle + pos.tilt).toFixed(2)}deg)`;
  }

  /* ---------- timed moves: the intro and the dip ---------- */
  /** While set, a GSAP timeline is steering the pen instead of the scroll. */
  let steer: PenTarget | null = null, base: PenTarget = { q: rest, lift: 1 };
  const leg = (tl: gsap.core.Timeline, duration: number, fn: (t: number) => PenTarget) => {
    const o = { t: 0 };
    tl.to(o, { t: 1, duration, ease: "none", onUpdate: () => { steer = { ...fn(o.t), exact: true }; } });
  };

  let introDone = false, intro: gsap.core.Timeline | null = null;
  function startIntro() {
    const hi = planWrite($(".hi")), from = P(W + 160, hi.start.y - 120);
    const fly = (a: Pt, b: Pt) => (t: number) => ({ q: hop(a, b, ease(t), 28), lift: 1 });
    const stroke = (name: Parameters<HeroWord["draw"]>[0]) => (t: number) => ({ q: word.draw(name, t), lift: 0 });
    Object.assign(pos, from); steer = { q: from, lift: 1, exact: true };
    penEl.style.visibility = "visible";
    intro = gsap.timeline({ onComplete: finishIntro });
    leg(intro, 0.7, fly(from, hi.start));
    leg(intro, 1.1, (t) => showWrite(hi, t, word.ink));
    leg(intro, 0.45, fly(hi.end, word.start("main")));
    leg(intro, 3.3, stroke("main"));
    leg(intro, 0.3, fly(word.end("main"), word.start("cross")));
    leg(intro, 0.35, stroke("cross"));
    leg(intro, 0.25, fly(word.end("cross"), word.start("dot")));
    leg(intro, 0.12, stroke("dot"));
    leg(intro, 0.25, fly(word.end("dot"), word.start("swoosh")));
    leg(intro, 1, stroke("swoosh"));
  }
  function finishIntro() {
    if (introDone) return;
    introDone = true;
    if (!intro) Object.assign(pos, rest);
    intro?.kill(); intro = null; steer = null;
    showWrite(planWrite($(".hi")), 1, word.ink); word.finish();
    if (!reduced) penEl.style.visibility = "visible";
    [$("nav"), ...$$(".intro")].forEach((e, i) => { if (reduced) e.classList.add("on"); else later(() => e.classList.add("on"), i * 140); });
    hero.classList.add("ready");
    later(settle, 0);
  }

  let dip: { tl: gsap.core.Timeline; y: number; soak: () => void } | null = null;
  function endDip() { dip?.soak(); dip?.tl.kill(); dip = null; steer = null; }
  function startDip() {
    if (dip || !introDone) return;
    const next = (inkIndex + 1) % INKS.length;
    let wet = false;
    const soak = () => { if (wet) return; wet = true; setInk(next); $("#live").textContent = `Ink is now ${INKS[next].name}`; };
    if (reduced) { soak(); return; }
    const m = docRect($("#mouth")), c = P(m.cx, m.cy), over = P(c.x, c.y - 54), from = P(pos.x, pos.y), deep = c.y + 20 * scale;
    const sink = (k: number): PenTarget => { const y = lerp(over.y, deep, k); return { q: P(c.x, y), lift: 0, dip: Math.max(0, y - c.y) }; };
    const tl = gsap.timeline({ onComplete: endDip });
    dip = { tl, y: scrollY, soak };
    leg(tl, 0.65, (t) => ({ q: hop(from, over, ease(t), 46), lift: 1 }));
    leg(tl, 0.32, (t) => sink(ease(t)));
    tl.add(soak).fromTo("#ripple", { attr: { rx: 4, ry: 1.4 }, opacity: 0.95 }, { attr: { rx: 22, ry: 7 }, opacity: 0, duration: 0.9, ease: "power2.out" }, "<");
    tl.addLabel("out", "<0.22");
    const lift = { t: 0 };
    tl.to(lift, { t: 1, duration: 0.38, ease: "none", onUpdate: () => { steer = { ...sink(1 - ease(lift.t)), exact: true }; } }, "out");
    tl.addLabel("drip");
    tl.set("#drop", { x: over.x, y: over.y, scale: 0.3, opacity: 1, backgroundColor: () => ink }, "drip")
      .to("#drop", { scale: 1, y: "+=3", duration: 0.17, ease: "none" })
      .to("#drop", { x: c.x, y: c.y - 5, duration: 0.36, ease: "power2.in" })
      .set("#drop", { opacity: 0 });
    const back = { t: 0 };
    tl.to(back, { t: 1, duration: 0.55, ease: "none", onUpdate: () => { steer = { q: hop(over, base.q, ease(back.t), 40), lift: 1, exact: true }; } }, "drip+=0.42");
  }
  bottle.addEventListener("click", startDip, { signal });

  /* ---------- drawing on the hero ---------- */
  const pad = $<HTMLCanvasElement>("#doodle"), ctx = pad.getContext("2d")!;
  let doodles: Doodle[] = [], drawing: Doodle | null = null, hover: { x: number; y: number } | null = null, padW = 0;
  function sizeDoodle() {
    const d = Math.min(devicePixelRatio || 1, 2);
    padW = hero.clientWidth; pad.width = padW * d; pad.height = hero.clientHeight * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    for (const s of doodles) s.points.forEach((_, i) => doodleTo(s, i));
  }
  /** Points are kept relative to the middle of the hero, so a drawing stays by the word when the window changes size. */
  function doodleTo(s: Doodle, i: number) {
    const at = (j: number) => P(s.points[j].x + padW / 2, s.points[j].y), q = at(i);
    ctx.fillStyle = ctx.strokeStyle = s.color; ctx.lineCap = "round";
    if (i) nibSlice(ctx, at(i - 1), at(i - 1), q, 8, 1.4);
    else { ctx.beginPath(); ctx.arc(q.x, q.y, 2.4, 0, 7); ctx.fill(); }
  }
  const local = (e: PointerEvent) => { const r = hero.getBoundingClientRect(); return P(e.clientX - r.left - padW / 2, e.clientY - r.top); };
  const canDraw = (e: PointerEvent) => introDone && !reduced && e.pointerType !== "touch";
  const onControl = (e: Event) => !!(e.target as Element).closest("a,button");
  hero.addEventListener("pointerdown", (e) => {
    if (!canDraw(e) || e.button || dip || onControl(e)) return;
    hero.setPointerCapture(e.pointerId);
    drawing = { color: ink, points: [local(e)] }; doodles.push(drawing); doodleTo(drawing, 0);
    hover = { x: e.clientX, y: e.clientY }; clearBtn.classList.add("on");
  }, { signal });
  hero.addEventListener("mousedown", (e) => { if (hero.classList.contains("ready") && !onControl(e)) e.preventDefault(); }, { signal });
  hero.addEventListener("pointermove", (e) => {
    if (!canDraw(e)) return;
    hover = { x: e.clientX, y: e.clientY };
    if (!drawing) return;
    const moves = e.getCoalescedEvents?.() ?? [];
    for (const c of moves.length ? moves : [e]) {
      const q = local(c);
      if (dist(q, drawing.points[drawing.points.length - 1]) > 1.2) { drawing.points.push(q); doodleTo(drawing, drawing.points.length - 1); }
    }
  }, { signal });
  for (const type of ["pointerup", "pointercancel"] as const) hero.addEventListener(type, () => { drawing = null; }, { signal });
  hero.addEventListener("pointerleave", () => { if (!drawing) hover = null; }, { signal });
  clearBtn.addEventListener("click", () => {
    doodles = []; ctx.clearRect(0, 0, pad.width, pad.height); clearBtn.classList.remove("on");
    $("#hero .acts a").focus({ preventScroll: true });
  }, { signal });

  /* ---------- the loop, on GSAP's ticker so timelines and Lenis have already moved this frame ---------- */
  function frame(_time: number, delta: number) {
    if (!pieces.length || reduced) return;
    const dt = clamp(delta, 1, 50);
    if (introDone) {
      if (dip && Math.abs(scrollY - dip.y) > H * 0.4) endDip();
      if (!dip) { const goal = target(); cur = lerp(cur, goal, per(0.22, dt)); if (Math.abs(cur - goal) < 0.2) cur = goal; }
      base = render();
    }
    if (steer) placePen(steer, dt);
    else if (introDone) placePen(hover ? { q: P(hover.x + scrollX, hover.y + scrollY), lift: drawing ? 0 : 1, exact: !!drawing } : base, dt);
  }
  gsap.ticker.add(frame);

  const nav = $("nav"), stick = () => nav.classList.toggle("stuck", scrollY > 20);
  addEventListener("scroll", () => {
    stick();
    if (!drawing) hover = null;
    if (!introDone && pieces.length && scrollY > 2) finishIntro();
  }, { passive: true, signal });
  let resizing: ReturnType<typeof setTimeout> | undefined;
  addEventListener("resize", () => {
    clearTimeout(resizing);
    resizing = later(() => {
      if (!pieces.length) return;
      if (dip) endDip();
      if (!introDone) finishIntro();
      sizePen(); build(); Object.assign(pos, render().q);
    }, 150);
  }, { signal });

  /** A font or image that lands late can move the text. Plan the route again, or the ink ends up beside the words. */
  function settle() { if (pieces.length && introDone && Math.abs(document.body.offsetHeight - built) > 1) { build(); Object.assign(pos, render().q); } }
  const grown = new ResizeObserver(settle);
  grown.observe(document.body);

  /* ---------- start once the fonts are in, because the route is measured from the text ---------- */
  sizePen(); stick();
  const fonts = Promise.all([".hi", "#about h2", ".num", ".headline em", ".sub"].map((s) => document.fonts.load(getComputedStyle($(s)).font).catch(() => [])));
  void Promise.race([fonts, new Promise((r) => later(() => r(null), 3000))]).then(() => {
    if (signal.aborted) return;
    build();
    if (reduced || scrollY > 2) finishIntro(); else startIntro();
    // Fonts that arrive after the 3 s limit move things, so plan the route again.
    void fonts.then(() => document.fonts.ready).then(() => { if (!signal.aborted && introDone) build(); });
  });

  /* Read-only view for the browser tests. */
  window.__ink = {
    get pieces() { return pieces; }, get colors() { return colors; }, get introDone() { return introDone; }, get dipping() { return !!dip; },
    get doodles() { return doodles.length; }, get maxScroll() { return maxScroll; }, get ink() { return ink; }, wordInk: word.ink, pos,
    get target() { return steer ?? base; },
  };

  return () => {
    abort.abort(); grown.disconnect(); gsap.ticker.remove(frame); intro?.kill(); dip?.tl.kill();
    timers.forEach(clearTimeout); svg.replaceChildren(); pieces = [];
    $$("main .on, nav.on").forEach((e) => e.classList.remove("on"));
    hero.classList.remove("ready"); penEl.style.visibility = ""; delete window.__ink;
  };
}
