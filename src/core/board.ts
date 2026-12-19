import type { Board, Piece } from './model/types';
import { type Bounds, emptyBounds, growBounds } from './geom/vec';

export const BOARD_COLORS: { name: string; color: string }[] = [
  { name: 'Siyah boya', color: '#161616' },
  { name: 'Ham MDF', color: '#b4956f' },
  { name: 'Beyaz boya', color: '#ecebe6' },
];

/** Outer edge of the planned strips: centreline ± half the strip width. */
export function neonBounds(pieces: Piece[], widthOf: (profileId: string) => number): Bounds {
  const b = emptyBounds();
  for (const pc of pieces) {
    const hw = widthOf(pc.profileId) / 2;
    for (const p of pc.pts) growBounds(b, p, hw);
  }
  return b;
}

/** Board left around the neon on each side, mm; negative = the neon hangs over that edge. */
export function boardMargins(bd: Board, nb: Bounds): { left: number; right: number; top: number; bottom: number } {
  return { left: nb.minX - bd.x, right: bd.x + bd.w - nb.maxX, top: nb.minY - bd.y, bottom: bd.y + bd.h - nb.maxY };
}

/** A w × h board centred on the given bounds. */
export function centredBoard(w: number, h: number, b: Bounds, color: string): Board {
  return { w, h, color, x: Math.round((b.minX + b.maxX - w) / 2), y: Math.round((b.minY + b.maxY - h) / 2) };
}

/** Rectangle union of bounds and the board (the area a 1:1 template has to cover). */
export function withBoard(b: Bounds, bd: Board | null): Bounds {
  if (!bd) return b;
  return {
    minX: Math.min(b.minX, bd.x),
    minY: Math.min(b.minY, bd.y),
    maxX: Math.max(b.maxX, bd.x + bd.w),
    maxY: Math.max(b.maxY, bd.y + bd.h),
  };
}
