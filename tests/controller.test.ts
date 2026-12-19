import { describe, it, expect } from 'vitest';
import {
  CONTROLLER,
  channelAmps,
  channelForColor,
  initialCtrl,
  modeLabel,
  outputs,
  play,
  press,
  stepSeconds,
  type Ctrl,
  type Key,
} from '../src/core/controller';
import { PRESET_COLORS, newDoc } from '../src/core/model/defaults';
import { planDesign } from '../src/core/plan/planner';
import { buildStrokes } from '../src/core/model/strokes';

const run = (keys: Key[], at = 0, s: Ctrl = initialCtrl()) => keys.reduce((st, k) => press(st, k, at), s);
const near = (a: number[], b: number[]) => a.forEach((v, i) => expect(v).toBeCloseTo(b[i], 5));

describe('RGB controller', () => {
  it('colour keys light their outputs, white lights all three', () => {
    near(outputs(run(['red']), 0), [1, 0, 0]);
    near(outputs(run(['yellow']), 0), [1, 1, 0]);
    near(outputs(run(['cyan']), 0), [0, 1, 1]);
    near(outputs(run(['white']), 0), [1, 1, 1]);
  });

  it('B/S dims a static colour; power off darkens and ignores keys until switched on', () => {
    near(outputs(run(['blue', 'bs-', 'bs-']), 0), [0, 0, 0.8]);
    const off = run(['red', 'power', 'green']);
    near(outputs(off, 0), [0, 0, 0]);
    near(outputs(press(off, 'power', 0), 0), [1, 0, 0]);
  });

  it('▶ plays a pattern at a set speed, switching the controller on', () => {
    const s = play(run(['red', 'power']), 'jump3', 6, 10);
    expect(s.on).toBe(true);
    expect(modeLabel(s, 10)).toBe('JUMP3');
    expect(s.speed).toBe(6);
    // one step at speed 6 is 0.8 s / 1.35²
    const step = stepSeconds('jump3', 6);
    expect(step).toBeCloseTo(0.8 / 1.35 ** 2, 6);
    near(outputs(s, 10 + 0.5 * step), [1, 0, 0]);
    near(outputs(s, 10 + 1.5 * step), [0, 1, 0]);
    near(outputs(s, 10 + 2.5 * step), [0, 0, 1]);
    expect(play(initialCtrl(), 'fade3', 99, 0).speed).toBe(8);
  });

  it('JUMP3 steps R, G, B; FADE3 blends them', () => {
    const j = run(['jump3']);
    near(outputs(j, 0.1), [1, 0, 0]);
    near(outputs(j, 0.9), [0, 1, 0]);
    near(outputs(j, 1.7), [0, 0, 1]);
    near(outputs(j, 2.5), [1, 0, 0]);
    const f = run(['fade3']);
    near(outputs(f, 1.25), [0.5, 0.5, 0]);
    near(outputs(f, 2.5), [0, 1, 0]);
  });

  it('FLASH blinks, AUTO runs through the patterns', () => {
    const f = run(['flash']);
    near(outputs(f, 0.1), [1, 0, 0]);
    near(outputs(f, 0.3), [0, 0, 0]);
    near(outputs(f, 0.5), [0, 1, 0]);
    const a = run(['auto']);
    expect(modeLabel(a, 1)).toBe('AUTO · JUMP3');
    expect(modeLabel(a, 6)).toBe('AUTO · JUMP7');
    expect(modeLabel(a, 12)).toBe('AUTO · FADE3');
  });

  it('a speed change keeps the pattern where it is, then runs faster', () => {
    const f = run(['fade7']);
    const before = outputs(f, 3.3);
    const faster = press(f, 'bs+', 3.3);
    near(outputs(faster, 3.3), before);
    expect(faster.speed).toBe(5);
    // 1 s later the faster clock has moved 1.35 s along the pattern
    near(outputs(faster, 4.3), outputs(f, 3.3 + 1.35));
  });

  it('arrows mix a colour; keys 1-6 store and recall it', () => {
    let s = run(['red', 'diy1', 'g+', 'g+', 'g+']);
    near(outputs(s, 0), [1, 0.3, 0]);
    s = run(['blue', 'diy1'], 0, s);
    near(outputs(s, 0), [1, 0.3, 0]);
    expect(modeLabel(s, 0)).toBe('HAFIZA 1');
    near(outputs(run(['b-'], 0, run(['white'], 0, s)), 0), [1, 1, 0.9]);
  });

  it('wires preset colours by hue: blue to B, green and yellow to G, amber and red to R', () => {
    const ch = Object.fromEntries(PRESET_COLORS.map((c) => [c.name, channelForColor(c.color)]));
    expect(ch).toMatchObject({ Mavi: 'B', 'Buz mavisi': 'B', Mor: 'B', Yeşil: 'G', Sarı: 'G', Amber: 'R', Turuncu: 'R', Kırmızı: 'R', Pembe: 'R' });
  });

  it('the starting project is wired by level and stays far inside the 12 A per output', () => {
    const doc = newDoc();
    expect(doc.items.map((i) => `${i.kind === 'path' ? i.name : ''} → ${i.channel}`)).toEqual([
      'Ekolayzır · Mavi → B',
      'Ekolayzır · Yeşil → G',
      'Ekolayzır · Sarı → G',
      'Ekolayzır · Amber → R',
      'Ekolayzır · Kırmızı → R',
    ]);
    const r = planDesign(buildStrokes(doc, new Map()), doc.profiles, doc.settings);
    const ch = new Map(doc.items.map((i) => [i.id, i.channel]));
    const amps = channelAmps(r.pieces, (id) => ch.get(id), (id) => doc.profiles.find((p) => p.id === id)!);
    expect(amps.direct).toBe(0);
    for (const c of ['R', 'G', 'B'] as const) expect(amps[c]).toBeLessThan(CONTROLLER.ampsPerChannel / 4);
    expect(amps.R + amps.G + amps.B).toBeCloseTo(r.power.amps, 5);
  });
});
