/**
 * Every bird of the set comes at three levels of detail, drawn over the same sketch: the outline for a
 * first evening, the bird with its marks, and the bird with its feathers where it lives. On the canvas
 * the level can be exchanged like the face of a ghost.
 */
import type { ChoiceSet, NeonTemplate, TemplatePart } from '../../templates';
import { chosen, circ, dot, fit, mirrored, r2, shift } from '../kit';

export type Level = 'sade' | 'orta' | 'detayli';

export const LEVELS: { id: Level; label: string }[] = [
  { id: 'sade', label: 'Sade' },
  { id: 'orta', label: 'Orta' },
  { id: 'detayli', label: 'Detaylı' },
];

const MID = 22;

/** Pens for a sketch whose middle is cx, cy: they draw it k times as large around the middle of the grid. */
export function pens(cx: number, cy: number, k: number) {
  const X = (x: number) => r2(MID + (x - cx) * k);
  const Y = (y: number) => r2(MID + (y - cy) * k);
  return {
    /** lines, their ends trimmed so that every one of them lights up to the end */
    z: (...paths: string[]): string[] => paths.map((p) => fit(shift(p, MID - cx * k, MID - cy * k, k))),
    /** lines whose ends stay where they are drawn */
    raw: (...paths: string[]): string[] => paths.map((p) => shift(p, MID - cx * k, MID - cy * k, k)),
    /** smallest ring of strip around a point of the sketch */
    ring: (x: number, y: number, seam = 90): string => dot(X(x), Y(y), seam),
    /** circle of radius r (in units of the sketch) */
    circle: (x: number, y: number, r: number, seam = 90): string => circ(X(x), Y(y), r * k, seam),
  };
}

/** Points by angle (degrees, clockwise from the right) and distance from a centre: for crests and fans. */
export const around =
  (cx: number, cy: number) =>
  (a: number, r: number): string =>
    `${r2(cx + r * Math.cos((a * Math.PI) / 180))} ${r2(cy + r * Math.sin((a * Math.PI) / 180))}`;

/** The same short stroke from every one of the given points: hair, flecks, rows of feathers. */
export const strokes = (dx: number, dy: number, ...from: string[]): string[] =>
  from.map((p) => {
    const [x, y] = p.trim().split(/\s+/).map(Number);
    return `${p}, ${r2(x + dx)} ${r2(y + dy)}`;
  });

export { mirrored };

/** What a level shows, how many pieces of strip it takes and how many metres in all. */
type About = [tip: string, pieces: number, metres: number];

/** The three templates of one bird. */
export function bird(
  id: string,
  name: string,
  emoji: string,
  drawn: Record<Level, TemplatePart[]>,
  about: Record<Level, About>,
): NeonTemplate[] {
  const detail: ChoiceSet = {
    id: 'detay',
    title: 'Detay',
    options: LEVELS.map(({ id: level, label }) => ({ id: level, label, parts: drawn[level] })),
  };
  return LEVELS.map(({ id: level, label }) => {
    const [tip, pieces, metres] = about[level];
    return {
      id: `kus-${id}-${level}`,
      name,
      emoji,
      words: `${label}\n${effort(pieces, metres)}`,
      tip,
      parts: chosen(detail, level),
      choices: [detail],
    };
  });
}

/** Work and strip a drawing takes, rounded like the status line of the canvas; the tests hold it against the plan. */
export const effort = (pieces: number, metres: number): string =>
  `${pieces}\u00a0parça · ${metres.toLocaleString('tr-TR', { maximumFractionDigits: 1 })}\u00a0m`;
