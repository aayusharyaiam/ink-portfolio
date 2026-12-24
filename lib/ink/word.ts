import { P, dist, docRect, sample, type Pt } from "./geometry";

/* The word "portfolio" as one joined-up stroke, in a 760 x 300 box. */
const pts = (s: string) => s.trim().split(/\s+/).map((q) => { const [x, y] = q.split(",").map(Number); return P(x, y); });
const MAIN = pts(`14,212 40,190 62,140 72,116 69,170 64,232 59,284 66,236 71,176 76,146 96,122 122,119 137,142 131,176 107,197 80,192
  98,202 126,199 143,177 154,141 177,121 158,129 148,157 155,190 178,203 202,189 208,152 196,124 181,122 195,131 222,124 240,106 246,126
  263,117 268,146 266,200 284,196 302,166 316,96 322,44 316,108 313,170 319,198 340,202 358,182 376,128 394,62 392,38 378,42 371,84
  369,152 366,222 360,282 374,270 381,236 386,206 399,197 410,175 421,139 443,121 424,129 414,157 420,190 442,203 465,189 470,152
  459,124 445,122 459,131 486,124 506,96 526,56 528,36 515,36 505,66 502,126 502,182 510,200 530,200 548,180 560,148 566,120 564,162
  566,194 576,203 587,184 597,140 619,121 600,129 590,157 596,190 618,203 641,189 646,152 635,124 621,122 636,130 668,124 700,112`);
const CROSS = pts("296,96 318,92 343,90");
const DOT = pts("563,85 566,90 569,95");
const SWOOSH = pts("700,112 726,140 724,180 706,224 640,248 480,258 300,256 150,250 70,244");

export type StrokeName = "main" | "cross" | "dot" | "swoosh";
interface Stroke { s: Pt[]; cost: number[]; nib: number; blobs: boolean; drawn: number; begun: boolean }

/** Each sample costs its length times how sharply it turns, so the pen slows down in curves. */
function makeStroke(p: Pt[], nib: number, blobs: boolean): Stroke {
  const s = sample(p), cost = [0];
  for (let i = 1; i < s.length; i++) {
    const a = s[Math.max(0, i - 3)], b = s[i], c = s[Math.min(s.length - 1, i + 3)];
    let turn = Math.abs(Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(b.y - a.y, b.x - a.x));
    if (turn > Math.PI) turn = 2 * Math.PI - turn;
    cost.push(cost[i - 1] + dist(s[i - 1], b) * (1 + turn * 1.5));
  }
  return { s, cost, nib, blobs, drawn: 0, begun: false };
}

/** One slice of a flat italic nib held at 45 degrees. z starts a little behind a, so slices overlap without seams. */
export function nibSlice(ctx: CanvasRenderingContext2D, z: Pt, a: Pt, b: Pt, width: number, hair: number) {
  const nx = (Math.SQRT1_2 / 2) * width, ny = -nx;
  ctx.beginPath();
  ctx.moveTo(z.x + nx, z.y + ny); ctx.lineTo(b.x + nx, b.y + ny); ctx.lineTo(b.x - nx, b.y - ny); ctx.lineTo(z.x - nx, z.y - ny);
  ctx.closePath(); ctx.fill();
  ctx.lineWidth = hair;
  ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
}

export class HeroWord {
  private readonly ctx: CanvasRenderingContext2D;
  private box = { x: 0, y: 0, k: 1 };
  private readonly strokes: Record<StrokeName, Stroke> = {
    main: makeStroke(MAIN, 13, true), cross: makeStroke(CROSS, 9, true), dot: makeStroke(DOT, 13, false), swoosh: makeStroke(SWOOSH, 5, true),
  };

  constructor(private readonly canvas: HTMLCanvasElement, readonly ink: string) {
    this.ctx = canvas.getContext("2d")!;
  }

  /** Fits the canvas to its box and redraws whatever was already written. */
  resize() {
    const o = docRect(this.canvas), d = Math.min(devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(o.w * d); this.canvas.height = Math.round(o.h * d);
    this.ctx.setTransform(this.canvas.width / 760, 0, 0, this.canvas.height / 300, 0, 0);
    this.box = { x: o.l, y: o.t, k: o.w / 760 };
    for (const name of Object.keys(this.strokes) as StrokeName[]) {
      const st = this.strokes[name], n = st.s.length - 1, was = st.drawn;
      st.drawn = 0; st.begun = false;
      if (was) this.draw(name, was === n ? 1 : st.cost[was] / st.cost[n]);
    }
  }

  /** Draws a stroke up to t and returns the document point the nib is on. */
  draw(name: StrokeName, t: number): Pt {
    const { ctx } = this, st = this.strokes[name], end = st.s.length - 1, goal = t * st.cost[end];
    let i = st.drawn;
    ctx.fillStyle = ctx.strokeStyle = this.ink; ctx.lineCap = "round";
    if (t > 0 && !st.begun) { st.begun = true; if (st.blobs) this.blob(st.s[0], st.nib * 0.32); }
    while (i < end && st.cost[i + 1] <= goal + 1e-6) { i++; nibSlice(ctx, st.s[Math.max(0, i - 2)], st.s[i - 1], st.s[i], st.nib, 1.6); }
    if (i === end && st.drawn < i && st.blobs) this.blob(st.s[i], st.nib * 0.2);
    st.drawn = i;
    return this.onPage(st.s[i]);
  }

  finish() { for (const name of Object.keys(this.strokes) as StrokeName[]) this.draw(name, 1); }
  start(name: StrokeName) { return this.onPage(this.strokes[name].s[0]); }
  end(name: StrokeName) { const { s } = this.strokes[name]; return this.onPage(s[s.length - 1]); }

  private onPage(q: Pt) { return P(this.box.x + q.x * this.box.k, this.box.y + q.y * this.box.k); }
  private blob(q: Pt, r: number) { this.ctx.beginPath(); this.ctx.arc(q.x, q.y, r, 0, 7); this.ctx.fill(); }
}
