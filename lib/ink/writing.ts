import { P, clamp, dist, docRect, ease, hop, lerp, type Pt } from "./geometry";

/** Where the pen should be. lift: 0 on the paper, 1 in the air. */
export interface PenTarget {
  q: Pt;
  lift: number;
  /** Skip the glide and sit exactly on q. */
  exact?: boolean;
  /** Pixels of nib hidden below the ink surface while dipping. */
  dip?: number;
}

interface Char { el: HTMLElement; x: number; on?: boolean }
interface Line { chars: Char[]; l: number; r: number; h: number; y0: number; y1: number }
type Segment = { s: number; len: number } & ({ line: Line } | { a: Pt; b: Pt });
export interface WritePlan { segs: Segment[]; lines: Line[]; len: number; start: Pt; end: Pt }

/** Small cursive loops along a line of text, at distance d from its start. */
function linePoint(l: Line, d: number): Pt {
  const w = l.r - l.l, r = 0.13 * l.h;
  d = clamp(d, 0, w);
  const th = d / (1.15 * r);
  return P(l.l + d - 0.45 * r * Math.sin(th), lerp(l.y0, l.y1, d / w) + r * Math.cos(th) - 0.3 * r);
}
const lineEnd = (l: Line) => linePoint(l, Infinity);

/** Groups the characters of a heading into lines and plans the pen's way along them. */
export function planWrite(el: Element): WritePlan {
  const lines: Line[] = [];
  let cur: Line | undefined;
  for (const c of el.querySelectorAll<HTMLElement>(".ch")) {
    const r = docRect(c);
    if (!cur || r.l < cur.chars[cur.chars.length - 1].x - 2) lines.push((cur = { chars: [], l: r.l, r: r.r, h: r.h, y0: r.cy, y1: r.cy }));
    cur.chars.push({ el: c, x: r.cx });
    cur.r = r.r; cur.y1 = r.cy;
  }
  const segs: Segment[] = [];
  let len = 0;
  lines.forEach((line, i) => {
    if (i) {
      const a = lineEnd(lines[i - 1]), b = linePoint(line, 0), h = Math.min(130, dist(a, b) * 0.3);
      segs.push({ a, b, s: len, len: h }); len += h;
    }
    segs.push({ line, s: len, len: line.r - line.l }); len += line.r - line.l;
  });
  return { segs, lines, len, start: linePoint(lines[0], 0), end: lineEnd(lines[lines.length - 1]) };
}

/** Shows the heading written up to p (0 to 1) and returns the pen's place. */
export function showWrite(plan: WritePlan, p: number, color: string): PenTarget {
  const d = p * plan.len;
  let at: PenTarget = { q: plan.start, lift: 1 };
  for (const s of plan.segs) {
    if ("line" in s) {
      for (const c of s.line.chars) {
        const on = p >= 1 || (p > 0 && d - s.s >= c.x - s.line.l);
        if (c.on === on) continue;
        c.on = on; c.el.classList.toggle("on", on);
        if (on) c.el.style.color = color;
      }
    }
    if (p > 0 && d >= s.s) at = "line" in s ? { q: linePoint(s.line, d - s.s), lift: 0 } : { q: hop(s.a, s.b, ease(clamp((d - s.s) / s.len, 0, 1)), 16), lift: 1 };
  }
  return p >= 1 ? { q: plan.end, lift: 1 } : at;
}
