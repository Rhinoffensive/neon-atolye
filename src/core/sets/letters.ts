/** Single stroke capitals and digits for the signs among the drawings, bent to what the strip can do. */
import { dot, shift, whole } from './kit';

/**
 * 7 units tall: width, then the strokes. A lone point is a dot, as small as the strip allows whatever
 * the size of the word; above the letter (negative y) it also keeps its distance to it.
 */
const LETTERS: Record<string, [number, ...string[]]> = {
  A: [6.2, '0 7, 0 2.6, 3.1 0, 6.2 2.6, 6.2 7', '0.4 4.8, 5.8 4.8'],
  B: [4.8, '0 7*, 0 0*, 3 0, 4.6 1.7, 3.4 3.4, 4.8 5.3, 3 7z'],
  C: [4.8, '4.8 1.2, 2.6 0, 0 3.5, 2.6 7, 4.8 5.8'],
  D: [5, '0 7*, 0 0*, 2.2 0, 5 3.5, 2.2 7z'],
  E: [4.6, '4.6 0, 0 0*, 0 7*, 4.6 7', '1 3.5, 4.4 3.5'],
  F: [4.6, '4.6 0, 0 0*, 0 7', '1 3.5, 4.8 3.5'],
  G: [5.2, '5 1.2, 2.8 0, 0 3.5, 2.4 7, 5.2 7*, 5.2 3.8*, 2.4 3.8'],
  Ğ: [5.2, '5 1.2, 2.8 0, 0 3.5, 2.4 7, 5.2 7*, 5.2 3.8*, 2.4 3.8', '0.8 -3.2, 2.8 -1.8, 4.8 -3.2'],
  H: [5.6, '0 0, 0 7', '5.6 0, 5.6 7', '1 3.5, 4.6 3.5'],
  I: [0, '0 0, 0 7'],
  İ: [1.4, '0.7 0, 0.7 7', '0.7 -2.2'],
  K: [5, '0 0, 0 7', '4.8 0, 1 3.6*, 5 7'],
  L: [4.4, '0 0, 0 7*, 4.4 7'],
  M: [6.4, '0 7, 0 0!, 3.2 4.4*, 6.4 0!, 6.4 7'],
  N: [5.4, '0 7, 0 0!, 5.4 7!, 5.4 0'],
  O: [6.2, '3.1 7, 6.2 5.2, 6.2 1.8, 3.1 0, 0 1.8, 0 5.2z'],
  P: [4.8, '0 7, 0 0*, 3 0, 4.8 1.9, 3 3.8, 0.9 3.8'],
  R: [5, '0 7, 0 0*, 3 0, 4.8 1.9, 3 3.8, 0.9 3.8', '2.4 4.7, 5 7.4'],
  S: [4.8, '4.8 1, 2.4 0, 0.2 1.7, 2.4 3.5, 4.8 5.3, 2.4 7, 0 6'],
  T: [5.2, '0 0, 5.2 0', '2.6 1, 2.6 7'],
  U: [5.2, '0 0, 0 4.4, 2.6 7, 5.2 4.4, 5.2 0'],
  Ü: [5.2, '0 0, 0 4.4, 2.6 7, 5.2 4.4, 5.2 0', '0.5 -2.2', '4.7 -2.2'],
  V: [5.2, '0 0, 2.6 7*, 5.2 0'],
  W: [9, '0 0, 2.2 7*, 4.5 1.6!, 6.8 7*, 9 0'],
  X: [5, '0 0, 2 3.5*, 0 7', '5 0, 3 3.5*, 5 7'],
  Y: [5.2, '0 0, 2.6 2.9*, 5.2 0', '2.6 3.6, 2.6 7'],
  Z: [4.8, '0 0, 4.8 0*, 0 7*, 4.8 7'],
  0: [4.8, '2.4 7, 4.8 5.2, 4.8 1.8, 2.4 0, 0 1.8, 0 5.2z'],
  1: [2.4, '0 1.8, 2.4 0*, 2.4 7'],
  2: [4.8, '0 1.4, 2.4 0, 4.6 1.8, 3.6 4, 0 7!, 4.8 7'],
  3: [4.7, '0 1, 2.3 0, 4.5 1.7, 3.3 3.4, 4.7 5.3, 2.3 7, 0 6'],
  4: [4.6, '0 0, 0 4*, 3.5 4', '4.6 0, 4.6 7'],
  5: [4.6, '4.4 0, 0.4 0*, 0 3*, 2.4 2.7, 4.6 4.8, 2.4 7, 0 6.2'],
  6: [4.8, '4 0, 1.2 1.6, 0 4.6, 2.4 7, 4.8 4.9, 2.9 3, 1.5 3.6'],
  7: [4.6, '0 0, 4.6 0*, 1.4 7'],
  8: [4.8, '2.4 7, 4.8 5.3, 3.3 3.4, 4.5 1.7, 2.4 0, 0.3 1.7, 1.5 3.4, 0 5.3z'],
  9: [4.8, '0.8 7, 3.6 5.4, 4.8 2.4, 2.4 0, 0 2.1, 1.9 4, 3.3 3.4'],
  ':': [2.6, '1.3 1.6', '1.3 5.4'],
  '/': [3.4, '3.4 -0.4, 0 7.4'],
  '!': [2.6, '1.3 0, 1.3 3.8', '1.3 6'],
  '-': [3.8, '0 3.5, 3.8 3.5'],
};

/** A letter k times as large: its width and its strokes. Loops are stretched a little so that no dark end is left in them. */
const glyphs = new Map<string, [number, string[]]>();
const glyph = (c: string, k: number): [number, string[]] => {
  const key = `${c}${k}`;
  let g = glyphs.get(key);
  if (!g) {
    const [width, ...strokes] = LETTERS[c];
    let w = width * k;
    g = [
      w,
      strokes.map((s) => {
        if (!s.includes(',')) return s;
        const path = shift(s, 0, 0, k);
        if (!s.endsWith('z')) return path;
        const loop = whole(path);
        w = Math.max(...loop.split(',').map(parseFloat));
        return loop;
      }),
    ];
    g[0] = w;
    glyphs.set(key, g);
  }
  return g;
};

const widthOf = (c: string, k: number) => (c === ' ' ? 2 * k : glyph(c, k)[0]);

/** The strokes of a text letter by letter (none for a space), from x = left on; y is its top, k times 7 units its height. */
export const letters = (text: string, left: number, y: number, gap = 2, k = 1): string[][] => {
  let x = left;
  return [...text].map((c) => {
    const at = x;
    x += widthOf(c, k) + gap;
    if (c === ' ') return [];
    return glyph(c, k)[1].map((stroke) => {
      if (stroke.includes(',')) return shift(stroke, at, y);
      const [dx, dy] = stroke.split(' ').map(Number);
      return dot(at + dx * k, y + (dy < 0 ? dy : dy * k));
    });
  });
};

const start = (text: string, x: number, gap: number, k: number) =>
  x - ([...text].reduce((sum, c) => sum + widthOf(c, k), 0) + gap * (text.length - 1)) / 2;

/** The same, centred on x. */
export const lettersAt = (text: string, x: number, y: number, gap = 2, k = 1): string[][] => letters(text, start(text, x, gap, k), y, gap, k);
/** A word in one piece, centred on x. */
export const word = (text: string, x: number, y: number, gap = 2, k = 1): string[] => lettersAt(text, x, y, gap, k).flat();
