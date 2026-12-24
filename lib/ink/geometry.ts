export interface Pt { x: number; y: number }
export interface Box { l: number; t: number; r: number; b: number; w: number; h: number; cx: number; cy: number }

export const P = (x: number, y: number): Pt => ({ x, y });
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const f1 = (n: number) => n.toFixed(1);

/** A point on the small upward arc the lifted pen follows from a to b. */
export const hop = (a: Pt, b: Pt, t: number, height: number) =>
  P(lerp(a.x, b.x, t), lerp(a.y, b.y, t) - Math.sin(Math.PI * t) * height);

/** Element box in document coordinates. */
export function docRect(el: Element): Box {
  const r = el.getBoundingClientRect(), l = r.left + scrollX, t = r.top + scrollY;
  return { l, t, r: l + r.width, b: t + r.height, w: r.width, h: r.height, cx: l + r.width / 2, cy: t + r.height / 2 };
}

/** Centripetal Catmull-Rom as cubic Beziers: no kinks when points are unevenly spaced. */
function beziers(p: Pt[]): [Pt, Pt, Pt, Pt][] {
  const out: [Pt, Pt, Pt, Pt][] = [];
  for (let i = 0; i < p.length - 1; i++) {
    const p1 = p[i], p2 = p[i + 1], p0 = p[i - 1] ?? p1, p3 = p[i + 2] ?? p2;
    const d1 = Math.sqrt(dist(p0, p1)), d2 = Math.sqrt(dist(p1, p2)), d3 = Math.sqrt(dist(p2, p3));
    const control = (a: Pt, b: Pt, e: Pt, da: number) => {
      if (da < 1e-4) return P(b.x, b.y);
      const k = 2 * da * da + 3 * da * d2 + d2 * d2, m = 3 * da * (da + d2);
      return P((da * da * e.x - d2 * d2 * a.x + k * b.x) / m, (da * da * e.y - d2 * d2 * a.y + k * b.y) / m);
    };
    out.push([p1, control(p0, p1, p2, d1), control(p3, p2, p1, d3), p2]);
  }
  return out;
}

export const toPath = (p: Pt[]) =>
  `M${f1(p[0].x)} ${f1(p[0].y)}` +
  beziers(p).map(([, b, c, d]) => `C${f1(b.x)} ${f1(b.y)} ${f1(c.x)} ${f1(c.y)} ${f1(d.x)} ${f1(d.y)}`).join("");

/** Points about one unit apart along the smooth curve through p. */
export function sample(p: Pt[]): Pt[] {
  const out = [p[0]];
  let last = p[0];
  for (const [a, b, c, d] of beziers(p)) {
    const n = Math.max(4, Math.ceil(dist(a, d) * 3));
    for (let i = 1; i <= n; i++) {
      const t = i / n, u = 1 - t, w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
      const q = P(w[0] * a.x + w[1] * b.x + w[2] * c.x + w[3] * d.x, w[0] * a.y + w[1] * b.y + w[2] * c.y + w[3] * d.y);
      if (dist(q, last) >= 1) { out.push(q); last = q; }
    }
  }
  out.push(p[p.length - 1]);
  return out;
}
