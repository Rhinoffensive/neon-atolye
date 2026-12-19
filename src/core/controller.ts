/**
 * Simulation of a 3-channel RGB LED controller with its remote (CATA CT-9150 type: outputs R, G,
 * B with a common V+, 12-24 V, 12 A per channel, 432 W). Single-colour neon strips are each wired
 * to one output, so the remote's "colours" switch and dim groups of strips.
 */
import type { Channel, Piece, StripProfile } from './model/types';

export type { Channel };
export const CHANNELS: Channel[] = ['R', 'G', 'B'];
export type Rgb = [number, number, number];
export type Mode = 'static' | 'jump3' | 'jump7' | 'fade3' | 'fade7' | 'flash' | 'auto';

export const CONTROLLER = { name: 'CT-9150', ampsPerChannel: 12, maxWatts: 432 };

export type Key =
  | 'power'
  | 'red'
  | 'green'
  | 'blue'
  | 'yellow'
  | 'purple'
  | 'cyan'
  | 'white'
  | 'jump3'
  | 'jump7'
  | 'bs+'
  | 'bs-'
  | 'fade3'
  | 'fade7'
  | 'flash'
  | 'auto'
  | 'r+'
  | 'r-'
  | 'g+'
  | 'g-'
  | 'b+'
  | 'b-'
  | 'diy1'
  | 'diy2'
  | 'diy3'
  | 'diy4'
  | 'diy5'
  | 'diy6';

export const KEY_COLORS: Partial<Record<Key, Rgb>> = {
  red: [1, 0, 0],
  green: [0, 1, 0],
  blue: [0, 0, 1],
  yellow: [1, 1, 0],
  purple: [1, 0, 1],
  cyan: [0, 1, 1],
  white: [1, 1, 1],
};
const C3: Rgb[] = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];
const C7: Rgb[] = [...C3, [1, 1, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1]];

export const LEVELS = 10;
export const SPEEDS = 8;
const STEP = 0.1;

/** Seconds at speed 4: one JUMP step, one FADE transition, half a FLASH blink. */
const JUMP = 0.8;
const FADE = 2.5;
const BLINK = 0.22;
/** AUTO plays the patterns in turn, each for this long (at speed 4). */
const AUTO: [Mode, number][] = [
  ['jump3', 6 * JUMP],
  ['jump7', 7 * JUMP],
  ['fade3', 3 * FADE],
  ['fade7', 7 * FADE],
  ['flash', 28 * BLINK],
];

export interface Ctrl {
  on: boolean;
  mode: Mode;
  /** colour of the static mode: level per output, 0..1 */
  color: Rgb;
  /** brightness 1..LEVELS */
  bright: number;
  /** speed 1..SPEEDS */
  speed: number;
  /** colour memories behind keys 1-6 */
  diy: (Rgb | null)[];
  /** memory the arrows are editing, -1 = none */
  slot: number;
  /** pattern clock (s at speed 4) at time t0 */
  c0: number;
  t0: number;
}

export const initialCtrl = (): Ctrl => ({
  on: true,
  mode: 'static',
  color: [1, 1, 1],
  bright: LEVELS,
  speed: 4,
  diy: [null, null, null, null, null, null],
  slot: -1,
  c0: 0,
  t0: 0,
});

const rate = (speed: number) => Math.pow(1.35, speed - 4);

/** Seconds one JUMP step or one FADE transition takes at the given speed. */
export const stepSeconds = (mode: 'jump3' | 'jump7' | 'fade3' | 'fade7', speed: number): number =>
  (mode.startsWith('jump') ? JUMP : FADE) / rate(speed);
const clock = (s: Ctrl, now: number) => s.c0 + (now - s.t0) * rate(s.speed);
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const tidy = (v: number) => Math.round(clamp(v, 0, 1) * 100) / 100;

/** New controller state after a key press at time `now` (s). Off: only the power key works. */
export function press(s: Ctrl, key: Key, now: number): Ctrl {
  if (key === 'power') return { ...s, on: !s.on };
  if (!s.on) return s;
  const col = KEY_COLORS[key];
  if (col) return { ...s, mode: 'static', color: [...col] as Rgb, slot: -1 };
  switch (key) {
    case 'jump3':
    case 'jump7':
    case 'fade3':
    case 'fade7':
    case 'flash':
    case 'auto':
      return { ...s, mode: key, c0: 0, t0: now };
    case 'bs+':
    case 'bs-': {
      const d = key === 'bs+' ? 1 : -1;
      if (s.mode === 'static') return { ...s, bright: clamp(s.bright + d, 1, LEVELS) };
      // keep the pattern where it is while the speed changes
      return { ...s, speed: clamp(s.speed + d, 1, SPEEDS), c0: clock(s, now), t0: now };
    }
    case 'r+':
    case 'r-':
    case 'g+':
    case 'g-':
    case 'b+':
    case 'b-': {
      const i = 'rgb'.indexOf(key[0]);
      const color = [...s.color] as Rgb;
      color[i] = tidy(color[i] + (key[1] === '+' ? STEP : -STEP));
      const diy = s.slot >= 0 ? s.diy.map((c, k) => (k === s.slot ? color : c)) : s.diy;
      return { ...s, mode: 'static', color, diy };
    }
    default: {
      // 1-6: recall a memory, or store the current colour in an empty one
      const k = Number(key.slice(3)) - 1;
      const saved = s.diy[k];
      if (saved) return { ...s, mode: 'static', color: [...saved] as Rgb, slot: k };
      return { ...s, mode: 'static', slot: k, diy: s.diy.map((c, j) => (j === k ? ([...s.color] as Rgb) : c)) };
    }
  }
}

/** Switch on and start a pattern at a speed, as pressing its key and then B/S± would. */
export function play(s: Ctrl, mode: Exclude<Mode, 'static'>, speed: number, now: number): Ctrl {
  return { ...s, on: true, mode, speed: clamp(Math.round(speed), 1, SPEEDS), slot: -1, c0: 0, t0: now };
}

const smooth = (f: number) => f * f * (3 - 2 * f);
const mix = (a: Rgb, b: Rgb, f: number): Rgb => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];

function pattern(mode: Exclude<Mode, 'static' | 'auto'>, c: number): Rgb {
  switch (mode) {
    case 'jump3':
      return C3[Math.floor(c / JUMP) % 3];
    case 'jump7':
      return C7[Math.floor(c / JUMP) % 7];
    case 'fade3':
    case 'fade7': {
      const cs = mode === 'fade3' ? C3 : C7;
      const k = c / FADE;
      const i = Math.floor(k) % cs.length;
      return mix(cs[i], cs[(i + 1) % cs.length], smooth(k - Math.floor(k)));
    }
    case 'flash': {
      const k = Math.floor(c / BLINK);
      return k % 2 ? [0, 0, 0] : C7[Math.floor(k / 2) % 7];
    }
  }
}

/** The pattern AUTO is playing at clock c, and the clock inside it. */
function autoAt(c: number): [Exclude<Mode, 'static' | 'auto'>, number] {
  const total = AUTO.reduce((a, [, d]) => a + d, 0);
  let t = c % total;
  for (const [m, d] of AUTO) {
    if (t < d) return [m as Exclude<Mode, 'static' | 'auto'>, t];
    t -= d;
  }
  return ['jump3', 0];
}

/** Duty (0..1) of the R, G and B outputs at time `now` (s). */
export function outputs(s: Ctrl, now: number): Rgb {
  if (!s.on) return [0, 0, 0];
  const b = s.bright / LEVELS;
  let c: Rgb;
  if (s.mode === 'static') c = s.color;
  else if (s.mode === 'auto') c = pattern(...autoAt(clock(s, now)));
  else c = pattern(s.mode, clock(s, now));
  return [c[0] * b, c[1] * b, c[2] * b];
}

/** The pattern being shown, for the display ("FADE7", or "AUTO · JUMP3"). */
export function modeLabel(s: Ctrl, now: number): string {
  if (!s.on) return 'KAPALI';
  if (s.mode === 'static') return s.slot >= 0 ? `HAFIZA ${s.slot + 1}` : 'SABİT';
  if (s.mode === 'auto') return `AUTO · ${autoAt(clock(s, now))[0].toUpperCase()}`;
  return s.mode.toUpperCase();
}

/** Output a strip colour goes to when wired by hue: reds, oranges and pinks to R, yellows and greens to G, the rest to B. */
export function channelForColor(hex: string): Channel {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  if (d < 1) return 'B';
  let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h = (h * 60 + 360) % 360;
  if (h < 45 || h >= 300) return 'R';
  return h < 165 ? 'G' : 'B';
}

/** Current (A) drawn through each output, and by strips wired straight to the power supply. */
export function channelAmps(
  pieces: Piece[],
  channelOf: (itemId: string) => Channel | undefined,
  profOf: (profileId: string) => StripProfile,
): Record<Channel | 'direct', number> {
  const out = { R: 0, G: 0, B: 0, direct: 0 };
  for (const pc of pieces) {
    const p = profOf(pc.profileId);
    const a = (p.wattPerM * pc.units * p.cutUnit) / 1000 / p.voltage;
    out[channelOf(pc.itemId) ?? 'direct'] += a;
  }
  return out;
}
