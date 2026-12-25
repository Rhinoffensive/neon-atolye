/**
 * Drawing kit of the themed sets. Every drawing lives on a grid centred on 22, 22 (wide ones reach past
 * 0 and 44), one grid unit being 11 mm of board. The grid comes from the 44 x 44 pixel spell icons the
 * first set was drawn over; it fits the strip well: the tightest bend (R12) is about one unit and two
 * strips fit a unit apart.
 */
import { C, circle, type ChoiceSet, type NeonTemplate, type TemplatePart } from '../templates';

// the five strips on hand
export const AMBER = C.amber;
export const RED = C.red;
export const ICE = C.ice;
export const YELLOW = C.lemon;
export const GREEN = C.green;

/** mm per grid unit */
export const PX = 11;
const MID = 22;
const R_MIN = 12.9;
/** radius of a corner marked '*' */
const R_CORNER = 14;

const mm = (v: number) => (v - MID) * PX;
export const r2 = (n: number) => Math.round(n * 100) / 100;

/** Contour point: [x, y] pulls a smooth curve, [x, y, r] is a corner of radius r (0 = cut there). */
type Ctl = [number, number] | [number, number, number];

/**
 * Outline of lines and arcs steered by control points. Corners get exactly their radius; at plain
 * points the line bends as gently as the neighbours leave room for (it passes the middle of the
 * edges, not the points). Closed outlines start, and have their seam, in the middle of the first
 * edge.
 */
function contour(points: Ctl[], closed = true): string {
  const n = points.length;
  const at = (i: number) => points[((i % n) + n) % n];
  const len = (i: number) => Math.hypot(at(i + 1)[0] - at(i)[0], at(i + 1)[1] - at(i)[1]);
  const isEnd = (i: number) => !closed && (i <= 0 || i >= n - 1);
  const half = points.map((b, i) => {
    if (isEnd(i)) return Math.PI / 2;
    const a = at(i - 1);
    const c = at(i + 1);
    const u = Math.atan2(a[1] - b[1], a[0] - b[0]);
    const v = Math.atan2(c[1] - b[1], c[0] - b[0]);
    const d = Math.abs(u - v) % (2 * Math.PI);
    return Math.min(d, 2 * Math.PI - d) / 2;
  });
  /** tangent length of a fixed corner; undefined for curve points */
  const fixed = points.map((p, i) => (isEnd(i) ? 0 : p[2] === undefined ? undefined : p[2] / Math.tan(half[i])));
  /** room a curve point has on the edge towards point j */
  const room = (edge: number, j: number) => {
    const f = fixed[((j % n) + n) % n];
    return f === undefined ? len(edge) / 2 : len(edge) - f;
  };
  const t = points.map((_, i) => fixed[i] ?? Math.max(0, 0.995 * Math.min(room(i - 1, i - 1), room(i, i + 1))));
  const on = (i: number, j: number, d: number): string => {
    const [x, y] = at(i);
    const [X, Y] = at(j);
    const L = Math.hypot(X - x, Y - y) || 1;
    return `${r2(x + ((X - x) / L) * d)} ${r2(y + ((Y - y) / L) * d)}`;
  };
  const turn = (i: number) => {
    const [ax, ay] = at(i - 1);
    const [bx, by] = at(i);
    const [cx, cy] = at(i + 1);
    return (bx - ax) * (cy - by) - (by - ay) * (cx - bx) > 0 ? 1 : 0;
  };
  const corner = (k: number) => {
    const i = ((k % n) + n) % n;
    const r = r2(t[i] * Math.tan(half[i]));
    if (t[i] < 0.01 || r > 1e5) return `L${at(i)[0]} ${at(i)[1]}`;
    return `L${on(i, i - 1, t[i])}A${r} ${r} 0 0 ${turn(i)} ${on(i, i + 1, t[i])}`;
  };
  if (!closed) {
    let d = `M${at(0)[0]} ${at(0)[1]}`;
    for (let i = 1; i < n - 1; i++) d += corner(i);
    return `${d}L${at(n - 1)[0]} ${at(n - 1)[1]}`;
  }
  // the first edge's middle, or where its two bends leave a straight bit
  const free = len(0) - t[0] - t[1 % n];
  const start = on(0, 1, t[0] + free / 2);
  let d = `M${start}`;
  for (let k = 1; k <= n; k++) d += corner(k);
  return `${d}L${start}Z`;
}

/**
 * Smooth line through the given pixels: 'x y, x y, ...', closed by a trailing 'z'. A point marked
 * '*' is a tight corner (R14) instead of a bend, one marked '!' stays sharp (the strip is cut
 * there). Bends are kept at R12.9 or wider; where the pixels ask for less, the line passes a little
 * inside the point.
 */
export function trace(path: string): string {
  const closed = path.endsWith('z');
  const pts = path
    .replace(/z$/, '')
    .split(',')
    .map((s) => {
      const [x, y] = s.replace(/[!*]/, '').trim().split(/\s+/).map(Number);
      return { x: mm(x), y: mm(y), cut: s.includes('!'), corner: s.includes('*') };
    });
  const n = pts.length;
  const at = (i: number) => ((i % n) + n) % n;
  const isEnd = (i: number) => !closed && (i === 0 || i === n - 1);
  const c = pts.map((p) => ({ x: p.x, y: p.y }));
  /** edge directions at point i and half the angle between them */
  const turn = (i: number) => {
    const b = c[i];
    const a = c[at(i - 1)];
    const e = c[at(i + 1)];
    const la = Math.hypot(a.x - b.x, a.y - b.y);
    const le = Math.hypot(e.x - b.x, e.y - b.y);
    const ux = (a.x - b.x) / la + (e.x - b.x) / le;
    const uy = (a.y - b.y) / la + (e.y - b.y) / le;
    const u = Math.hypot(ux, uy);
    return { la, le, ux: ux / (u || 1), uy: uy / (u || 1), straight: u < 1e-6, half: Math.acos(Math.min(1, u / 2)) };
  };
  /** what point j takes of an edge of length len; undefined where it bends as gently as it can */
  const taken = (j: number) => (isEnd(j) || pts[j].cut ? 0 : pts[j].corner ? R_CORNER / Math.tan(turn(j).half) : undefined);
  const room = (len: number, j: number) => {
    const t = taken(j);
    return t === undefined ? len / 2 : len - t;
  };
  // steer the control points outwards until the bends pass through the pixels
  for (let step = 0; step < 30; step++) {
    const next = c.map((b, i) => {
      const p = pts[i];
      if (p.cut || p.corner || isEnd(i)) return b;
      const { la, le, ux, uy, straight, half } = turn(i);
      if (straight) return b;
      const t = Math.min(room(la, at(i - 1)), room(le, at(i + 1)));
      if (t * Math.tan(half) < R_MIN) return { x: b.x + 0.3 * (p.x - b.x), y: b.y + 0.3 * (p.y - b.y) };
      const sag = t * (1 / Math.cos(half) - Math.tan(half));
      return { x: b.x + 0.5 * (p.x - ux * sag - b.x), y: b.y + 0.5 * (p.y - uy * sag - b.y) };
    });
    next.forEach((q, i) => (c[i] = q));
  }
  return contour(
    c.map((q, i): Ctl => (pts[i].cut || pts[i].corner ? [r2(q.x), r2(q.y), pts[i].cut ? 0 : R_CORNER] : [r2(q.x), r2(q.y)])),
    closed,
  );
}

/** Jagged version of a path: every point between its ends becomes a tight corner. */
export const jag = (path: string): string => {
  const pts = path.replace(/z$/, '').split(',');
  const closed = path.endsWith('z');
  const last = pts.length - 1;
  return pts.map((s, i) => (/[!*]/.test(s) || (!closed && (i === 0 || i === last)) ? s : `${s}*`)).join(',') + (closed ? 'z' : '');
};

/** Lines of one colour, each a `trace` path (or ready path data starting with M). */
export const ink = (name: string, color: string, ...lines: string[]): TemplatePart =>
  ({ name, color, d: lines.map((l) => (l.startsWith('M') ? l : trace(l))).join('') });

/** mm of strip per cut unit */
const UNIT = 25;
/** mm of a loop that go to its seam: two caps (8 + 4), the gap (2), and what the planner's polyline cuts off the bends */
const SEAM = 15;
/** Length of a loop that lights whole cut units, nearest to the given one (3 units are the least). */
const wholeLoop = (length: number) => UNIT * Math.max(3, Math.round((length - SEAM) / UNIT)) + SEAM;

/** Circle of about r pixels around pixel x, y, made to light whole cut units. */
export const circ = (x: number, y: number, r: number, seamDeg = 90): string =>
  circle(mm(x), mm(y), r2(wholeLoop(2 * Math.PI * r * PX) / (2 * Math.PI)), seamDeg);
/** Smallest circle the strip can make, R1.3 pixels. */
export const dot = (x: number, y: number, seamDeg = 90): string => circ(x, y, 0, seamDeg);

/** Arc of a circle from one angle to another, in degrees clockwise from the right. */
export const arc = (x: number, y: number, r: number, from: number, to: number): string => {
  const at = (a: number) => `${r2(mm(x + r * Math.cos((a * Math.PI) / 180)))} ${r2(mm(y + r * Math.sin((a * Math.PI) / 180)))}`;
  return `M${at(from)}A${r2(r * PX)} ${r2(r * PX)} 0 ${Math.abs(to - from) > 180 ? 1 : 0} ${to > from ? 1 : 0} ${at(to)}`;
};

/** Straight strokes around x, y from radius r0 to r1, one for every angle. */
export const rays = (x: number, y: number, r0: number, r1: number, ...degs: number[]): string[] =>
  degs.map((deg) => {
    const c = Math.cos((deg * Math.PI) / 180);
    const s = Math.sin((deg * Math.PI) / 180);
    return `${r2(x + r0 * c)} ${r2(y + r0 * s)}, ${r2(x + r1 * c)} ${r2(y + r1 * s)}`;
  });

/** Ellipse traced through 12 points. */
export const oval = (cx: number, cy: number, rx: number, ry: number): string =>
  trace(
    Array.from({ length: 12 }, (_, i) => {
      const a = ((i * 30 + 105) * Math.PI) / 180;
      return `${r2(cx + rx * Math.cos(a))} ${r2(cy + ry * Math.sin(a))}`;
    }).join(',') + 'z',
  );

/** Ready path data (absolute M, L, A, Z: what `circ` returns) with every point sent through `to`. */
const mapData = (d: string, to: (x: number, y: number) => [number, number], k = 1, flip = false): string =>
  d.replace(/([MLA])([^MLAZ]*)/g, (_m, cmd: string, args: string) => {
    const n = args.trim().split(/[\s,]+/).map(Number);
    const [x, y] = to(n[n.length - 2] / PX + MID, n[n.length - 1] / PX + MID);
    const end = `${r2(mm(x))} ${r2(mm(y))}`;
    return cmd === 'A' ? `A${r2(n[0] * k)} ${r2(n[1] * k)} 0 ${n[3]} ${flip ? 1 - n[4] : n[4]} ${end}` : `${cmd}${end}`;
  });

/** The same path moved, scaled and turned (degrees) in grid units. */
export const shift = (path: string, dx: number, dy: number, k = 1, deg = 0): string => {
  const co = Math.cos((deg * Math.PI) / 180) * k;
  const si = Math.sin((deg * Math.PI) / 180) * k;
  const to = (x: number, y: number): [number, number] => [dx + x * co - y * si, dy + x * si + y * co];
  if (path.startsWith('M')) return mapData(path, to, k);
  return path
    .split(',')
    .map((s) => {
      const [, x, y, rest] = /^\s*(-?[\d.]+)\s+(-?[\d.]+)(.*)$/.exec(s)!;
      const [X, Y] = to(+x, +y);
      return `${r2(X)} ${r2(Y)}${rest}`;
    })
    .join(',');
};
/** Length in mm of path data made of lines and of arcs up to half a circle. */
const lengthOf = (d: string): number => {
  let [length, x, y] = [0, 0, 0];
  for (const [, cmd, args] of d.matchAll(/([MLA])([^MLAZ]*)/g)) {
    const n = args.trim().split(/[\s,]+/).map(Number);
    const [X, Y] = n.slice(-2);
    const chord = Math.hypot(X - x, Y - y);
    if (cmd === 'L') length += chord;
    if (cmd === 'A') length += 2 * n[0] * Math.asin(Math.min(1, chord / (2 * n[0])));
    [x, y] = [X, Y];
  }
  return length;
};

/** A closed path drawn slightly wider or narrower from x = 0 on, so that the loop lights whole cut units. */
export const whole = (path: string): string => {
  const wide = (k: number) => path.replace(/(^|,)\s*(-?[\d.]+)/g, (_m, comma: string, x: string) => `${comma}${r2(+x * k)}`);
  const measure = (k: number) => lengthOf(trace(wide(k)));
  const goal = wholeLoop(measure(1)) + 0.4;
  // the length grows almost evenly with the width: a few secant steps are enough
  let [k0, k1, l0] = [1, 1.05, measure(1)];
  for (let i = 0; i < 6; i++) {
    const l1 = measure(k1);
    if (Math.abs(l1 - goal) < 0.15 || l1 === l0) break;
    [k0, k1, l0] = [k1, k1 + ((goal - l1) * (k1 - k0)) / (l1 - l0), l1];
  }
  return wide(k1);
};

/** An open line made a little longer or shorter at its free ends, so that it lights whole cut units and no end stays dark. */
export const fit = (path: string): string => {
  if (path.startsWith('M') || path.endsWith('z')) return path;
  const pts = path.split(',');
  const last = pts.length - 1;
  const xy = (i: number) => pts[i].replace(/[!*]/, '').trim().split(/\s+/).map(Number);
  /** end point e pushed away from its neighbour n by d mm */
  const stretch = (e: number, n: number, d: number) => {
    const [[x, y], [X, Y]] = [xy(e), xy(n)];
    const L = Math.hypot(x - X, y - Y);
    const k = Math.max(0.2, 1 + d / PX / L);
    pts[e] = `${r2(X + (x - X) * k)} ${r2(Y + (y - Y) * k)}`;
  };
  // the strip is cut at sharp points: every run between them is a piece of its own
  const cuts = [0, ...pts.flatMap((p, i) => (p.includes('!') && i > 0 && i < last ? [i] : [])), last];
  cuts.slice(1).forEach((to, c) => {
    const from = cuts[c];
    const free = [...(from === 0 ? [[0, 1]] : []), ...(to === last ? [[last, last - 1]] : [])];
    const length = () => lengthOf(trace(pts.slice(from, to + 1).join(',')));
    // n units light up to 8 mm before the end of the last one; the planner's polyline cuts a little off the bends
    const goal = UNIT * Math.max(1, Math.round((length() + 8) / UNIT)) - 7.7;
    for (let i = 0; i < 4 && free.length; i++) {
      const miss = (goal - length()) / free.length;
      free.forEach(([e, n]) => stretch(e, n, miss));
    }
  });
  return pts.join(',');
};

/** The same path mirrored about x = ax. */
export const mirrored = (path: string, ax = MID): string =>
  path.startsWith('M')
    ? mapData(path, (x, y) => [2 * ax - x, y], 1, true)
    : path.replace(/(-?[\d.]+)(\s+-?[\d.]+)/g, (_m, x: string, y: string) => `${r2(2 * ax - +x)}${y}`);
/** Each path together with its mirror image about the middle of the grid. */
export const both = (...paths: string[]): string[] => paths.flatMap((p) => [p, mirrored(p)]);

/** The same paths k times as large about the middle of the grid. */
export const zoom =
  (k: number) =>
  (...paths: string[]): string[] =>
    paths.map((p) => shift(p, MID * (1 - k), MID * (1 - k), k));
/** Pixel position under `zoom(k)`. */
export const zoomed = (k: number, v: number) => r2(MID + (v - MID) * k);

/** The parts of one option of a choice, marked so that they can be exchanged later. */
export const chosen = (set: ChoiceSet, option: string): TemplatePart[] =>
  set.options.find((o) => o.id === option)!.parts.map((p) => ({ ...p, choice: `${set.id}:${option}` }));

/** Maker of a set's templates: ids start with the prefix of the set. */
export const maker =
  (prefix: string) =>
  (id: string, name: string, emoji: string, tip: string, parts: TemplatePart[], choices?: ChoiceSet[]): NeonTemplate => ({
    id: `${prefix}-${id}`,
    name,
    emoji,
    tip,
    parts,
    ...(choices ? { choices } : {}),
  });
