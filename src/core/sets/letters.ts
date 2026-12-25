/** Single stroke capitals and digits for the signs among the drawings, bent to what the strip can do. */
import { dot, shift } from './kit';

/** 7 units tall: width, then the strokes. */
const LETTERS: Record<string, [number, ...string[]]> = {
  A: [6.2, '0 7, 0 2.6, 3.1 0, 6.2 2.6, 6.2 7', '0.4 4.8, 5.8 4.8'],
  B: [4.8, '0 7*, 0 0*, 3 0, 4.6 1.7, 2.8 3.4, 4.8 5.3, 3 7z'],
  C: [4.8, '4.8 1.2, 2.6 0, 0 3.5, 2.6 7, 4.8 5.8'],
  D: [5, '0 7*, 0 0*, 2.2 0, 5 3.5, 2.2 7z'],
  E: [4.6, '4.6 0, 0 0*, 0 7*, 4.6 7', '1 3.5, 4.4 3.5'],
  F: [4.6, '4.6 0, 0 0*, 0 7', '1 3.5, 4.8 3.5'],
  G: [5.2, '5 1.2, 2.8 0, 0 3.5, 2.4 7, 5.2 7*, 5.2 3.8*, 2.4 3.8'],
  Ğ: [5.2, '5 1.2, 2.8 0, 0 3.5, 2.4 7, 5.2 7*, 5.2 3.8*, 2.4 3.8', '0.8 -3.2, 2.8 -1.8, 4.8 -3.2'],
  H: [5.6, '0 0, 0 7', '5.6 0, 5.6 7', '1 3.5, 4.6 3.5'],
  İ: [1.4, '0.7 0, 0.7 7', dot(0, 0)],
  K: [5, '0 0, 0 7', '4.8 0, 1 3.6*, 5 7'],
  L: [4.4, '0 0, 0 7*, 4.4 7'],
  M: [6.4, '0 7, 0 0!, 3.2 4.4*, 6.4 0!, 6.4 7'],
  P: [4.8, '0 7, 0 0*, 3 0, 4.8 1.9, 3 3.8, 0.9 3.8'],
  R: [5, '0 7, 0 0*, 3 0, 4.8 1.9, 3 3.8, 0.9 3.8', '2.4 4.7, 5 7.4'],
  S: [4.8, '4.8 1, 2.4 0, 0.2 1.7, 2.4 3.5, 4.8 5.3, 2.4 7, 0 6'],
  T: [5.2, '0 0, 5.2 0', '2.6 1, 2.6 7'],
  U: [5.2, '0 0, 0 4.4, 2.6 7, 5.2 4.4, 5.2 0'],
  V: [5.2, '0 0, 2.6 7*, 5.2 0'],
  W: [9, '0 0, 2.2 7*, 4.5 1.6!, 6.8 7*, 9 0'],
  Y: [5.2, '0 0, 2.6 2.9*, 5.2 0', '2.6 3.6, 2.6 7'],
  0: [4.8, '2.4 0, 0 1.8, 0 5.2, 2.4 7, 4.8 5.2, 4.8 1.8z'],
  1: [2.4, '0 1.8, 2.4 0*, 2.4 7'],
  2: [4.8, '0 1.4, 2.4 0, 4.6 1.8, 3.6 4, 0 7!, 4.8 7'],
  5: [4.6, '4.4 0, 0.4 0*, 0 3*, 2.4 2.7, 4.6 4.8, 2.4 7, 0 6.2'],
};

/** A word centred on x, its top at y, k times 7 units tall. */
export const word = (text: string, x: number, y: number, gap = 2, k = 1): string[] => {
  const chars = [...text];
  const width = (c: string) => (c === ' ' ? 2 : LETTERS[c][0]) * k;
  let left = x - (chars.reduce((sum, c) => sum + width(c), 0) + gap * (chars.length - 1)) / 2;
  return chars.flatMap((c) => {
    const at = left;
    left += width(c) + gap;
    if (c === ' ') return [];
    // the dot of the İ is as small as the strip allows, whatever the size of the word
    return LETTERS[c].slice(1).map((s) => ((s as string).startsWith('M') ? dot(at + 0.7 * k, y - 2.2) : shift(s as string, at, y, k)));
  });
};
