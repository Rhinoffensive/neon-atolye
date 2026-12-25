/**
 * Editing on the canvas: what a selection takes hold of; moving, scaling, turning and mirroring it; lines
 * drawn by hand and made fit for the strip. Functions that change something work on a draft of the
 * document (immer).
 */
import type { Bounds, DesignStroke, Doc, Item, PathItem, PlanSettings, StripProfile } from './model/types';
import { choiceOf } from './choices';
import { adjustEnds, cumLengths, pointAt, polyLength, resample } from './geom/polyline';
import { mapPath, polylineToD, scalePath, splitPath } from './geom/svgpath';
import { type Vec, add, boundsOf, closestOnSegment, deg, dist, dot, fromAngle, heading, lerp, mul, norm, perp, rad, rotate, sub, wrapAngle } from './geom/vec';
import { ledPitchOf, uid } from './model/defaults';

const r2 = (n: number) => Math.round(n * 100) / 100;

// ---------------------------------------------------------------- selection

/** What a selection takes hold of: the whole drawing, one of its parts, or a single line of a part. */
export type Scope = 'group' | 'part' | 'line';

export interface Selection {
  itemId: string | null;
  scope: Scope;
  /** index of the line in the item's path (scope 'line') */
  line: number;
}

/** Items a selection moves, scales or deletes together. Parts of one choice (the pack and its cord) stay together. */
export function membersOf(items: Item[], sel: Selection): Item[] {
  const it = items.find((i) => i.id === sel.itemId);
  if (!it) return [];
  if (sel.scope === 'line' || !it.groupId) return [it];
  const group = items.filter((i) => i.groupId === it.groupId);
  if (sel.scope === 'group') return group;
  return it.choice ? group.filter((i) => choiceOf(i) === choiceOf(it)) : [it];
}

/** The strokes a selection shows on the canvas. */
export function strokesOf(strokes: DesignStroke[], items: Item[], sel: Selection): DesignStroke[] {
  if (sel.scope === 'line') return strokes.filter((s) => s.id === `${sel.itemId}#${sel.line}`);
  const ids = new Set(membersOf(items, sel).map((i) => i.id));
  return strokes.filter((s) => ids.has(s.itemId));
}

/** The line under a point, if one is nearer than `tol` mm. */
export function lineAt(strokes: DesignStroke[], p: Vec, tol: number): { itemId: string; line: number } | null {
  let best: DesignStroke | null = null;
  let near = tol;
  for (const s of strokes)
    for (let i = 1; i < s.pts.length; i++) {
      const { d } = closestOnSegment(p, s.pts[i - 1], s.pts[i]);
      if (d < near) [near, best] = [d, s];
    }
  return best && { itemId: best.itemId, line: +best.id.slice(best.id.lastIndexOf('#') + 1) };
}

/** Items to change for a selection. A single line of a larger part becomes an item of its own first. */
export function take(d: Doc, sel: Selection): Item[] {
  const it = d.items.find((i) => i.id === sel.itemId);
  if (it?.kind === 'path' && sel.scope === 'line') {
    const lines = splitPath(it.d);
    if (lines.length > 1 && lines[sel.line]) {
      const own: PathItem = { ...it, id: uid('path'), d: lines[sel.line] };
      it.d = lines.filter((_, i) => i !== sel.line).join('');
      d.items.splice(d.items.indexOf(it) + 1, 0, own);
      return [d.items.find((i) => i.id === own.id)!];
    }
  }
  return membersOf(d.items, sel);
}

/** The one group of the document that lies under a line, if there is exactly one: what is drawn there belongs to it. */
export function groupUnder(pts: Vec[], strokes: DesignStroke[], items: Item[]): string | undefined {
  const b = boundsOf([pts], 10);
  const over = (o: Bounds) => o.minX < b.maxX && o.maxX > b.minX && o.minY < b.maxY && o.maxY > b.minY;
  const groups = [...new Set(items.map((i) => i.groupId))].filter((g): g is string => {
    const ids = new Set(items.filter((i) => i.groupId === g).map((i) => i.id));
    return !!g && over(boundsOf(strokes.filter((s) => ids.has(s.itemId)).map((s) => s.pts)));
  });
  return groups.length === 1 ? groups[0] : undefined;
}

// ---------------------------------------------------------------- moving, scaling, turning

export function moveItems(items: Item[], dx: number, dy: number): void {
  for (const it of items) [it.x, it.y] = [r2(it.x + dx), r2(it.y + dy)];
}

export function scaleItems(items: Item[], k: number, c: Vec): void {
  for (const it of items) {
    [it.x, it.y] = [r2(c.x + (it.x - c.x) * k), r2(c.y + (it.y - c.y) * k)];
    if (it.kind === 'text') it.capHeight = +(it.capHeight * k).toFixed(1);
    else it.d = scalePath(it.d, k);
  }
}

export function turnItems(items: Item[], degrees: number, c: Vec): void {
  for (const it of items) {
    const p = add(c, rotate(sub(it, c), rad(degrees)));
    [it.x, it.y] = [r2(p.x), r2(p.y)];
    // kept between -180 and 180
    it.rotation = r2(((((it.rotation + degrees + 180) % 360) + 360) % 360) - 180);
  }
}

/** Left and right swapped about the vertical line at x. Writing keeps its reading direction. */
export function flipItems(items: Item[], x: number): void {
  for (const it of items) {
    if (it.kind === 'text') continue;
    it.x = r2(2 * x - it.x);
    it.rotation = -it.rotation;
    it.d = mapPath(it.d, (p) => ({ x: -p.x, y: p.y }));
  }
}

/** Copies beside the originals; a copied group is a group of its own. Returns the first copy's id. */
export function copyItems(d: Doc, items: Item[], dx: number, dy: number): string | null {
  const group = uid('grp');
  const whole = items.length > 1 && !!items[0].groupId && d.items.every((i) => i.groupId !== items[0].groupId || items.includes(i));
  const copies = items.map((it): Item => ({ ...it, id: uid(it.kind === 'text' ? 'txt' : 'path'), x: r2(it.x + dx), y: r2(it.y + dy), ...(whole ? { groupId: group } : {}) }));
  d.items.push(...copies);
  return copies[0]?.id ?? null;
}

// ---------------------------------------------------------------- straight lines and arcs

/**
 * A straight line or an arc of a circle: its two ends and its bow, the distance of its middle from the
 * straight line as a share of that line's length (0 = straight, 0.5 = half a circle, positive = to the
 * right of the way from a to b).
 */
export interface Arc {
  a: Vec;
  b: Vec;
  bow: number;
}

/** tightest arc drawn, mm: a little wider than the strip's own limit */
const R_ARC = 14;

/** Length of an arc whose ends are 1 apart. */
const stretch = (bow: number) => (Math.abs(bow) < 1e-3 ? 1 : (2 * Math.atan(2 * Math.abs(bow)) * (0.25 + bow * bow)) / Math.abs(bow));

export function arcPoints({ a, b, bow }: Arc): Vec[] {
  const c = dist(a, b);
  if (Math.abs(bow) < 1e-3 || c < 1e-6) return [a, b];
  const side = perp(norm(sub(b, a)));
  const r = (c * (0.25 + bow * bow)) / (2 * Math.abs(bow));
  const half = 2 * Math.atan(2 * Math.abs(bow));
  // the middle of the arc lies on this side of the centre
  const up = Math.sign(bow);
  const centre = add(lerp(a, b, 0.5), mul(side, bow * c - up * r));
  const from = heading(mul(side, up)) + up * half;
  const n = Math.max(4, Math.ceil((2 * half * r) / 2));
  const pts = Array.from({ length: n + 1 }, (_, i) => add(centre, mul(fromAngle(from - (up * 2 * half * i) / n), r)));
  pts[0] = a;
  pts[n] = b;
  return pts;
}

export const arcMiddle = ({ a, b, bow }: Arc): Vec => add(lerp(a, b, 0.5), mul(perp(sub(b, a)), bow));

/** The arc (or straight line) a stroke is, or null if it is some other shape. */
export function arcOf(pts: Vec[], closed = false): Arc | null {
  const [a, b] = [pts[0], pts[pts.length - 1]];
  const c = dist(a, b);
  const length = polyLength(pts);
  if (closed || c < 5 || length > 3 * c) return null;
  const cum = cumLengths(pts);
  const at = (t: number) => pointAt(pts, cum, length * t);
  const bow = dot(sub(at(0.5), lerp(a, b, 0.5)), perp(sub(b, a))) / c ** 2;
  const ideal = arcPoints({ a, b, bow });
  const icum = cumLengths(ideal);
  const off = [0.1, 0.25, 0.4, 0.5, 0.6, 0.75, 0.9].map((t) => dist(at(t), pointAt(ideal, icum, icum[icum.length - 1] * t)));
  return Math.max(...off) < 0.5 + 0.002 * length ? { a, b, bow: Math.abs(bow) < 0.004 ? 0 : bow } : null;
}

type Ends = PlanSettings['freeEndMode'];

/** Drawn length of a free line on which n cut units light up; the 0.3 mm keep the planner from losing one to rounding. */
export const lengthFor = (n: number, p: StripProfile, ends: Ends): number =>
  n * p.cutUnit + (ends === 'lit' ? -ledPitchOf(p) : p.capFeed + p.capBlind) + 0.3;
/** Whole cut units nearest to a drawn length, at least one. */
export const unitsFor = (length: number, p: StripProfile, ends: Ends): number =>
  Math.max(1, Math.round((length - lengthFor(0, p, ends)) / p.cutUnit));

/** `angle` (radians), pulled to the nearest multiple of `step` degrees when it is within `reach` degrees of it. */
export function magnet(angle: number, step: number, reach: number): number {
  const near = Math.round(deg(angle) / step) * step;
  return Math.abs(deg(angle) - near) <= reach ? rad(near) : angle;
}

/**
 * The line pulled from its fixed end `a` to the pointer `p`: flat, upright and slanted lines catch, and
 * its length is one that lights whole cut units.
 */
export function pull(a: Vec, p: Vec, bow: number, strip: StripProfile, ends: Ends, free = false): Arc & { units: number } {
  const way = sub(p, a);
  const angle = free ? heading(way) : magnet(heading(way), 45, 4);
  let chord = Math.hypot(way.x, way.y);
  const units = unitsFor(chord * stretch(bow), strip, ends);
  // an arc may not get tighter than the strip bends
  const widest = (c: number) => (c <= 2 * R_ARC ? 0 : R_ARC / c);
  chord = lengthFor(units, strip, ends) / stretch(bow);
  if (bow && (chord * (0.25 + bow * bow)) / (2 * Math.abs(bow)) < R_ARC) {
    const most = Math.sign(bow) * Math.min(Math.abs(bow), widest(chord));
    return { a, b: add(a, mul(fromAngle(angle), lengthFor(units, strip, ends) / stretch(most))), bow: most, units };
  }
  return { a, b: add(a, mul(fromAngle(angle), chord)), bow, units };
}

/** The line bent by pulling its middle to the pointer `p`; the ends move evenly to keep whole cut units lit. */
export function bend({ a, b }: Arc, p: Vec, strip: StripProfile, ends: Ends): Arc & { units: number } {
  const mid = lerp(a, b, 0.5);
  const t = norm(sub(b, a));
  const raw = dot(sub(p, mid), perp(t)) / dist(a, b);
  const bow = Math.abs(raw) < 0.015 ? 0 : Math.max(-0.6, Math.min(0.6, raw));
  const out = pull(a, b, bow, strip, ends, true);
  const half = dist(a, out.b) / 2;
  return { ...out, a: add(mid, mul(t, -half)), b: add(mid, mul(t, half)) };
}

// ---------------------------------------------------------------- lines drawn by hand

/** Gaussian average along a line sampled every `ds` mm. Open lines keep their ends, closed ones go round. */
function soften(pts: Vec[], ds: number, sigma: number, closed: boolean): Vec[] {
  const reach = Math.ceil((3 * sigma) / ds);
  const n = pts.length;
  const ring = n - 1;
  const at = (i: number): Vec => {
    if (closed) return pts[((i % ring) + ring) % ring];
    // beyond an end the line goes on mirrored through that end
    if (i < 0) return sub(mul(pts[0], 2), pts[Math.min(n - 1, -i)]);
    if (i >= n) return sub(mul(pts[n - 1], 2), pts[Math.max(0, 2 * (n - 1) - i)]);
    return pts[i];
  };
  const out = pts.map((_, i) => {
    let [x, y, w] = [0, 0, 0];
    for (let j = -reach; j <= reach; j++) {
      const g = Math.exp(-((j * ds) ** 2) / (2 * sigma * sigma));
      const p = at(i + j);
      [x, y, w] = [x + g * p.x, y + g * p.y, w + g];
    }
    return { x: x / w, y: y / w };
  });
  if (closed) out[n - 1] = out[0];
  return out;
}

/** Tightest bend of a line sampled every `ds` mm, measured over 6 mm either way. */
function tightest(pts: Vec[], ds: number, closed: boolean): number {
  const h = Math.max(1, Math.round(6 / ds));
  const n = pts.length - (closed ? 1 : 0);
  const at = (i: number) => pts[closed ? ((i % n) + n) % n : i];
  let least = Infinity;
  for (let i = closed ? 0 : h; i < (closed ? n : n - h); i++) {
    const [p, q, s] = [at(i - h), at(i), at(i + h)];
    const area = Math.abs((q.x - p.x) * (s.y - p.y) - (q.y - p.y) * (s.x - p.x));
    if (area > 1e-9) least = Math.min(least, (dist(p, q) * dist(q, s) * dist(p, s)) / (2 * area));
  }
  return least;
}

/** mm between the points of a softened line */
const DS = 2;

/** Total turning of a line, radians: a shake adds to it, a clean bend does not. */
const turning = (pts: Vec[]): number =>
  pts.slice(2).reduce((sum, p, i) => sum + Math.abs(wrapAngle(heading(sub(p, pts[i + 1])) - heading(sub(pts[i + 1], pts[i])))), 0);

/** How far line b strays from line a at most. */
const strays = (a: Vec[], b: Vec[]): number =>
  Math.max(...b.filter((_, i) => i % 3 === 0).map((p) => Math.min(...a.slice(1).map((q, i) => closestOnSegment(p, a[i], q).d))));

/**
 * A smooth line the strip can follow, close to the given one, its length one that lights whole cut units.
 * What is still shaky after that gets smoother as long as it strays no more than `within` mm further.
 */
export function smoothLine(pts: Vec[], closed: boolean, sigma: number, strip: StripProfile, ends: Ends, within = 0): Vec[] {
  const step = (line: Vec[]) => resample(soften(line, DS, sigma, closed), DS);
  const first = step(resample(closed ? [...pts, pts[0]] : pts, DS));
  let out = first;
  for (let i = 0; i < 40; i++) {
    const next = step(out);
    const done = !within || turning(next) > 0.97 * turning(out) || strays(first, next) > within;
    if (done && tightest(out, DS, closed) >= R_ARC) break;
    out = next;
  }
  const length = polyLength(out);
  if (!closed) return adjustEnds(out, 0, lengthFor(unitsFor(length, strip, ends), strip, ends) - length);
  // a loop also holds both caps and the gap of its seam: 2 mm on the inside of the bend, more along its middle
  const seam = strip.capFeed + strip.capBlind + 2;
  const k = (Math.max(3, Math.round((length - seam) / strip.cutUnit)) * strip.cutUnit + seam + 1) / length;
  const c = mul(out.slice(1).reduce(add, { x: 0, y: 0 }), 1 / (out.length - 1));
  return out.map((p) => add(c, mul(sub(p, c), k)));
}

/**
 * What a stroke of the pen was meant to be. `shake` is how far (mm) a hand strays at this zoom. A line
 * that hardly leaves the straight one between its ends, or strays to both sides of it, becomes that
 * straight line; a stroke that comes back to its start is closed, a round one a circle; anything else is
 * smoothed.
 */
export function tidy(raw: Vec[], shake: number, strip: StripProfile, ends: Ends): { pts: Vec[]; closed: boolean } | null {
  const length = polyLength(raw);
  if (raw.length < 2 || length < 6) return null;
  const [a, b] = [raw[0], raw[raw.length - 1]];
  const chord = dist(a, b);
  const closed = length > 60 && chord < Math.max(10, 1.5 * shake) && length > 4 * chord;
  if (!closed && length < 1.35 * chord + shake) {
    const side = perp(norm(sub(b, a)));
    const off = raw.map((p) => dot(sub(p, a), side));
    const most = Math.max(...off.map(Math.abs));
    // a hand sways to the other side once or a few times; more often than that is a wave
    const sides = off.map((v) => (Math.abs(v) > 0.25 * most ? Math.sign(v) : 0)).filter(Boolean);
    const sways = sides.filter((v, i) => v !== sides[i - 1]).length;
    if (most <= Math.max(shake, 0.02 * chord) || (sways > 1 && sways < 6 && most <= 0.04 * chord)) {
      const line = pull(a, b, 0, strip, ends);
      return { pts: [line.a, line.b], closed: false };
    }
  }
  const pts = smoothLine(raw, closed, Math.max(7, 0.8 * shake), strip, ends, shake / 3);
  if (closed) {
    const c = mul(pts.slice(1).reduce(add, { x: 0, y: 0 }), 1 / (pts.length - 1));
    const r = polyLength(pts) / (2 * Math.PI);
    if (pts.every((p) => Math.abs(dist(p, c) - r) < 0.12 * r)) {
      const from = heading(sub(pts[0], c));
      return { pts: pts.map((_, i) => add(c, mul(fromAngle(from + (i / (pts.length - 1)) * 2 * Math.PI), r))), closed };
    }
  }
  return { pts, closed };
}

/** Give a path item new points (world mm); it then stands unturned at the first of them. */
export function redraw(it: PathItem, pts: Vec[], closed: boolean): void {
  const o = { x: r2(pts[0].x), y: r2(pts[0].y) };
  Object.assign(it, { ...o, rotation: 0, d: polylineToD(pts.map((p) => sub(p, o)), closed) });
}
