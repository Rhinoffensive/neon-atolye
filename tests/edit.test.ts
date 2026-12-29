import { describe, expect, it } from 'vitest';
import { produce } from 'immer';
import { ANATOLIAN_BIRDS } from '../src/core/sets/birds/anatolia';
import { NEW_ZEALAND_BIRDS } from '../src/core/sets/birds/newzealand';
import { UO_ARMED } from '../src/core/sets/uo/armed';
import { UO_ITEMS } from '../src/core/sets/uo/items';
import type { NeonTemplate } from '../src/core/templates';
import type { DesignStroke, Doc, Item, PathItem } from '../src/core/model/types';
import { choicesOf, pickChoice } from '../src/core/choices';
import {
  type Selection,
  arcOf,
  arcPoints,
  bend,
  copyItems,
  flipItems,
  groupUnder,
  lineAt,
  membersOf,
  moveItems,
  pull,
  redraw,
  scaleItems,
  strokesOf,
  take,
  tidy,
  turnItems,
} from '../src/core/edit';
import { defaultProfile, defaultSettings, normalizeDoc, profileFor } from '../src/core/model/defaults';
import { buildStrokes } from '../src/core/model/strokes';
import { planDesign } from '../src/core/plan/planner';
import { flattenPath, mapPath, splitPath } from '../src/core/geom/svgpath';
import { polyLength } from '../src/core/geom/polyline';
import { type Vec, boundsOf, cross, dist, sub } from '../src/core/geom/vec';

const GHOST = UO_ITEMS.find((t) => t.id === 'uo-ghost')!;
const strip = defaultProfile({ id: 'P' });

/** The document right after a template was picked from the gallery. */
function insert(t: NeonTemplate, groupId = 'g'): Doc {
  const doc: Doc = { version: 1, name: t.name, profiles: [], items: [], settings: defaultSettings() };
  t.parts.forEach((p, i) =>
    doc.items.push({
      id: `${groupId}${i}`,
      kind: 'path',
      name: `${t.name} · ${p.name}`,
      profileId: profileFor(doc, p.color).id,
      x: 100,
      y: 200,
      rotation: 0,
      d: p.d,
      groupId,
      template: t.id,
      ...(p.choice ? { choice: p.choice } : {}),
    }),
  );
  return doc;
}
const nameOf = (i: Item) => (i as PathItem).name;
const strokes = (doc: Doc): DesignStroke[] => buildStrokes(doc, new Map());
const box = (doc: Doc, of: (i: PathItem) => boolean = () => true) => {
  const ids = new Set(doc.items.filter((i) => of(i as PathItem)).map((i) => i.id));
  return boundsOf(strokes(doc).filter((s) => ids.has(s.itemId)).map((s) => s.pts));
};
const errors = (doc: Doc) => {
  const r = planDesign(strokes(doc), doc.profiles, doc.settings);
  return r.issues.filter((i) => i.severity === 'error').map((i) => i.message);
};
const show = (doc: Doc) => Object.fromEntries(choicesOf(doc.items, 'g').map((c) => [c.set.id, c.current]));

describe('faces and packs of the ghosts', () => {
  const ghosts = [GHOST, ...UO_ARMED];

  it('every ghost has the same choice of faces and packs, and none starts with the oval face', () => {
    for (const t of ghosts) {
      expect(t.choices?.map((c) => [c.id, c.options.length]), t.id).toEqual([['yuz', 8], ['canta', 7]]);
      expect(show(insert(t)), t.id).toEqual({ yuz: 'kizgin', canta: 'ilk' });
    }
  });

  for (const t of ghosts)
    it(`${t.id}: every face and every pack plans without errors`, () => {
      for (const set of t.choices!)
        for (const o of set.options) {
          const doc = insert(t);
          pickChoice(doc, 'g', set.id, o.id);
          expect(show(doc)[set.id]).toBe(o.id);
          expect(errors(doc), `${set.id}:${o.id}`).toEqual([]);
        }
    });

  it('a new option takes the place of the old one, whatever happened to the drawing before', () => {
    const plain = insert(GHOST);
    pickChoice(plain, 'g', 'canta', 'sandik');
    const chest = (i: PathItem) => i.choice === 'canta:sandik';
    const want = box(plain, chest);
    // moved, scaled, mirrored and turned first, exchanged afterwards: the same as the other way round
    const change = (doc: Doc) => {
      moveItems(doc.items, 30, -12);
      scaleItems(doc.items, 1.4, { x: 0, y: 0 });
      flipItems(doc.items, 50);
      turnItems(doc.items, 30, { x: 10, y: 20 });
    };
    const after = insert(GHOST);
    change(after);
    pickChoice(after, 'g', 'canta', 'sandik');
    change(plain);
    const [a, b] = [box(after, chest), box(plain, chest)];
    for (const side of ['minX', 'minY', 'maxX', 'maxY'] as const) expect(Math.abs(a[side] - b[side]), side).toBeLessThan(1);
    expect(b.maxX - b.minX).toBeGreaterThan(want.maxX - want.minX);
  });

  it('an empty hood can get a face again, and a pack that was moved is replaced where it lies', () => {
    const doc = insert(GHOST);
    const face = box(doc, (i) => i.choice === 'yuz:kizgin');
    pickChoice(doc, 'g', 'yuz', 'bos');
    expect(show(doc).yuz).toBe('bos');
    pickChoice(doc, 'g', 'yuz', 'kizgin');
    expect(box(doc, (i) => i.choice === 'yuz:kizgin')).toEqual(face);
    moveItems(doc.items.filter((i) => i.choice === 'canta:ilk'), -150, 5);
    pickChoice(doc, 'g', 'canta', 'kese');
    const there = box(doc, (i) => i.choice === 'canta:kese');
    pickChoice(doc, 'g', 'canta', 'ilk');
    moveItems(doc.items.filter((i) => i.choice === 'canta:ilk'), 150, -5);
    pickChoice(doc, 'g', 'canta', 'kese');
    const home = box(doc, (i) => i.choice === 'canta:kese');
    expect(home.minX - there.minX).toBeCloseTo(150, 0);
  });

  it('a ghost saved before the choices existed gets them: its ring becomes a part of its own', () => {
    const old = insert(GHOST);
    old.items = old.items.filter((i) => i.choice !== 'yuz:kizgin').map(({ choice: _, ...i }) => i);
    const ring = GHOST.choices![0].options.find((o) => o.id === 'halka')!.parts[0].d;
    const body = old.items.find((i) => nameOf(i) === 'Ghost · Hayalet') as PathItem;
    body.d += ring;
    const doc = normalizeDoc(old);
    expect(show(doc)).toEqual({ yuz: 'halka', canta: 'ilk' });
    expect(strokes(doc).length).toBe(strokes(old).length);
    expect(box(doc)).toEqual(box(old));
    pickChoice(doc, 'g', 'yuz', 'kurukafa');
    expect(strokes(doc).filter((s) => s.closed).length).toBe(strokes(old).filter((s) => s.closed).length - 1);
    // and only once
    expect(normalizeDoc(doc).items).toEqual(doc.items);
  });
});

describe('levels of detail of the birds', () => {
  const birds = [...ANATOLIAN_BIRDS, ...NEW_ZEALAND_BIRDS];
  const levelOf = (t: NeonTemplate) => t.id.split('-')[2];
  /** the three cards of every bird */
  const rows = birds.filter((t) => levelOf(t) === 'sade').map((t) => birds.filter((o) => o.choices![0] === t.choices![0]));
  const same = (a: Doc, b: Doc, what: string, within: number) => {
    const [p, q] = [box(a), box(b)];
    for (const side of ['minX', 'minY', 'maxX', 'maxY'] as const) expect(Math.abs(p[side] - q[side]), `${what} ${side}`).toBeLessThan(within);
  };

  for (const row of rows)
    it(`${row[0].name}: leafing through the levels on the canvas gives the drawings of its three cards`, () => {
      expect(row.map(levelOf)).toEqual(['sade', 'orta', 'detayli']);
      const [simple, middle, detailed] = row;
      const doc = insert(simple);
      expect(show(doc)).toEqual({ detay: 'sade' });
      for (const to of [detailed, middle, simple]) {
        pickChoice(doc, 'g', 'detay', levelOf(to));
        expect(show(doc)).toEqual({ detay: levelOf(to) });
        same(doc, insert(to), to.id, 0.5);
        expect(errors(doc), to.id).toEqual([]);
      }
    });

  it('a bird that was moved, enlarged and mirrored keeps its place, size and side at the next level', () => {
    const change = (doc: Doc) => {
      moveItems(doc.items, 40, -25);
      scaleItems(doc.items, 1.2, { x: 0, y: 0 });
      flipItems(doc.items, 60);
    };
    expect(rows.length).toBe(17);
    for (const [simple, , detailed] of rows) {
      const [doc, want] = [insert(simple), insert(detailed)];
      change(doc);
      pickChoice(doc, 'g', 'detay', 'detayli');
      change(want);
      same(doc, want, simple.id, 1);
    }
  });
});

describe('selection', () => {
  const doc = insert(GHOST);
  const at = (name: string) => doc.items.find((i) => nameOf(i) === `Ghost · ${name}`)!.id;
  const sel = (itemId: string, scope: Selection['scope'], line = 0): Selection => ({ itemId, scope, line });

  it('takes the whole drawing, a part with all its colours, or one line', () => {
    const d = insert(GHOST);
    pickChoice(d, 'g', 'canta', 'kese');
    const pouch = d.items.find((i) => nameOf(i) === 'Ghost · Kese')!.id;
    expect(membersOf(d.items, sel(pouch, 'group')).length).toBe(d.items.length);
    expect(membersOf(d.items, sel(pouch, 'part')).map(nameOf)).toEqual(['Ghost · Kese', 'Ghost · İp']);
    expect(strokesOf(strokes(d), d.items, sel(pouch, 'line', 1)).map((s) => s.id)).toEqual([`${pouch}#1`]);
  });

  it('finds a straight line anywhere along its length', () => {
    const flame = strokes(doc).find((s) => s.itemId === at('Alev'))!;
    expect(flame.pts.length).toBe(2);
    const [a, b] = flame.pts;
    for (const t of [0.05, 0.5, 0.95]) expect(lineAt(strokes(doc), { x: a.x + 3, y: a.y + (b.y - a.y) * t }, 5)).toEqual({ itemId: flame.itemId, line: 0 });
    expect(lineAt(strokes(doc), { x: -500, y: 0 }, 5)).toBeNull();
  });

  it('a single line becomes an item of its own when it is changed; nothing else moves', () => {
    const body = at('Hayalet');
    const before = strokes(doc);
    let own = '';
    const next = produce(doc, (d) => {
      const items = take(d, sel(body, 'line', 3));
      own = items[0].id;
      moveItems(items, 5, 0);
    });
    const after = strokes(next);
    expect(after.length).toBe(before.length);
    const moved = after.filter((s) => s.itemId === own);
    expect(moved.length).toBe(1);
    expect(moved[0].pts[0].x).toBeCloseTo(before.find((s) => s.id === `${body}#3`)!.pts[0].x + 5, 1);
    expect(next.items.find((i) => i.id === own)!.groupId).toBe('g');
    // a line that is alone in its item stays there
    expect(produce(doc, (d) => void take(d, sel(at('Alev'), 'line')))).toBe(doc);
  });

  it('what is drawn over a drawing belongs to it, unless two lie there', () => {
    const b = box(doc);
    const line = [{ x: b.minX - 30, y: b.minY + 50 }, { x: b.minX + 20, y: b.maxY }];
    expect(groupUnder(line, strokes(doc), doc.items)).toBe('g');
    expect(groupUnder(line.map((p) => ({ x: p.x - 200, y: p.y })), strokes(doc), doc.items)).toBeUndefined();
    const two: Doc = { ...doc, items: [...doc.items, ...insert(GHOST, 'h').items] };
    expect(groupUnder(line, strokes(two), two.items)).toBeUndefined();
  });
});

describe('moving, scaling, turning, mirroring', () => {
  it('turning back and mirroring twice give the drawing back', () => {
    const doc = insert(GHOST);
    const b = box(doc);
    const c = { x: (b.minX + b.maxX) / 2, y: (b.minY + b.maxY) / 2 };
    turnItems(doc.items, 100, c);
    turnItems(doc.items, 100, c);
    expect(doc.items[0].rotation).toBe(-160);
    turnItems(doc.items, 160, c);
    flipItems(doc.items, c.x);
    expect(box(doc).minX).toBeCloseTo(b.minX, 0);
    flipItems(doc.items, c.x);
    for (const side of ['minX', 'minY', 'maxX', 'maxY'] as const) expect(box(doc)[side]).toBeCloseTo(b[side], 0);
  });

  it('a mirrored drawing has its lantern on the other side and still plans', () => {
    const doc = insert(GHOST);
    const side = () => box(doc, (i) => i.name.endsWith('Fener')).minX - box(doc).minX;
    const right = side();
    flipItems(doc.items, 0);
    expect(side()).toBeLessThan(right);
    expect(errors(doc)).toEqual([]);
  });

  it('a copied drawing is a group of its own, a copied part stays in its group', () => {
    const doc = insert(GHOST);
    const n = doc.items.length;
    const id = copyItems(doc, [...doc.items], 20, 0);
    expect(doc.items.length).toBe(2 * n);
    expect(doc.items.find((i) => i.id === id)!.groupId).not.toBe('g');
    expect(new Set(doc.items.slice(n).map((i) => i.groupId)).size).toBe(1);
    copyItems(doc, [doc.items[0]], 20, 0);
    expect(doc.items.at(-1)!.groupId).toBe('g');
  });
});

/** A document with nothing but one line. */
const alone = (pts: Vec[], closed = false): Doc => {
  const it: PathItem = { id: 'a', kind: 'path', name: 'a', profileId: 'P', x: 0, y: 0, rotation: 0, d: '' };
  redraw(it, pts, closed);
  return { version: 1, name: '', profiles: [strip], items: [it], settings: defaultSettings() };
};
const planned = (doc: Doc) => planDesign(strokes(doc), doc.profiles, doc.settings).pieces;

describe('lines', () => {
  it('a pulled line catches on the upright and lights every cut unit it has', () => {
    for (const mm of [10, 60, 123, 449]) {
      const l = pull({ x: 0, y: 0 }, { x: mm * 0.05, y: mm }, 0, strip, 'lit');
      expect(l.b.x).toBeCloseTo(0, 6);
      expect(Math.abs(dist(l.a, l.b) - mm)).toBeLessThan(13);
      const [piece] = planned(alone([l.a, l.b]));
      expect(piece.units).toBe(l.units);
      expect(piece.darkTail).toBeLessThan(1);
    }
    expect(pull({ x: 0, y: 0 }, { x: 5, y: 100 }, 0, strip, 'lit', true).b.x).toBeGreaterThan(3);
  });

  it('an arc is recognised again, at any bow and in both directions', () => {
    for (const bow of [-0.5, -0.2, -0.03, 0, 0.05, 0.3]) {
      const arc = { a: { x: 20, y: 300 }, b: { x: 140, y: 10 }, bow };
      const back = arcOf(arcPoints(arc))!;
      expect(back.bow).toBeCloseTo(bow, 2);
      expect(dist(back.a, arc.a) + dist(back.b, arc.b)).toBeLessThan(0.01);
    }
    expect(arcOf([{ x: 0, y: 0 }, { x: 50, y: 0 }, { x: 50, y: 50 }])).toBeNull();
  });

  it('bending keeps the middle under the pointer, lights whole units and never gets too tight', () => {
    const line = { a: { x: 0, y: 0 }, b: { x: 292, y: 0 }, bow: 0 };
    const out = bend(line, { x: 146, y: 40 }, strip, 'lit');
    const pts = arcPoints(out);
    expect(pts[Math.round(pts.length / 2)].y).toBeCloseTo(40, -1);
    const [piece] = planned(alone(pts));
    expect(piece.units).toBe(out.units);
    expect(piece.darkTail).toBeLessThan(1);
    expect(bend(line, { x: 146, y: 2 }, strip, 'lit').bow).toBe(0);
    const tight = bend({ a: { x: 0, y: 0 }, b: { x: 42, y: 0 }, bow: 0 }, { x: 21, y: 60 }, strip, 'lit');
    expect(errors(alone(arcPoints(tight)))).toEqual([]);
  });

  /** a hand that trembles by `mm` around the way of `at` */
  const hand = (at: (t: number) => Vec, mm: number, n = 90) =>
    Array.from({ length: n + 1 }, (_, i) => {
      const p = at(i / n);
      return { x: p.x + mm * Math.sin(i * 0.9), y: p.y + mm * Math.cos(i * 1.7) };
    });

  it('a shaky staff becomes a straight one', () => {
    const out = tidy(hand((t) => ({ x: 40 + 9 * Math.sin(2 * Math.PI * t), y: 449 * t }), 1.5), 5, strip, 'lit')!;
    expect(out.closed).toBe(false);
    expect(out.pts.length).toBe(2);
    expect(out.pts[0].x).toBeCloseTo(out.pts[1].x, 5);
  });

  it('a curve stays a curve, without the tremble and with every unit lit', () => {
    const out = tidy(hand((t) => ({ x: 300 * t, y: 60 * Math.sin(Math.PI * t) }), 1.5), 5, strip, 'lit')!;
    expect(out.pts.length).toBeGreaterThan(20);
    const doc = alone(out.pts, out.closed);
    expect(errors(doc)).toEqual([]);
    const pieces = planned(doc);
    expect(pieces.length).toBe(1);
    expect(pieces[0].darkTail).toBeLessThan(1.5);
  });

  it('a stroke that returns to its start is a closed loop the strip can follow', () => {
    for (const r of [18, 22, 30, 45, 60, 90]) {
      const out = tidy(hand((t) => ({ x: r * Math.cos(6.2 * t), y: r * Math.sin(6.2 * t) }), 1), 5, strip, 'lit')!;
      expect(out.closed, `R${r}`).toBe(true);
      // round enough to have been meant as a circle: all points as far from the middle
      const [x, y] = [out.pts.slice(1).reduce((n, p) => n + p.x, 0), out.pts.slice(1).reduce((n, p) => n + p.y, 0)].map((n) => n / (out.pts.length - 1));
      const radii = out.pts.map((p) => Math.hypot(p.x - x, p.y - y));
      expect(Math.max(...radii) - Math.min(...radii), `R${r}`).toBeLessThan(0.1);
      const doc = alone(out.pts, true);
      expect(errors(doc), `R${r}`).toEqual([]);
      expect(planned(doc)[0].darkTail, `R${r}`).toBeLessThan(2);
    }
  });
  it('a shaky curve comes out smooth, a wave stays a wave', () => {
    const shaky = tidy(hand((t) => ({ x: 40 * Math.sin(6 * t), y: 300 * t }), 3), 6, strip, 'lit')!.pts;
    // which way it bends, where it bends at all (tighter than R300)
    const bends = shaky
      .slice(2)
      .map((p, i) => cross(sub(shaky[i + 1], shaky[i]), sub(p, shaky[i + 1])))
      .filter((c) => Math.abs(c) > 0.027)
      .map(Math.sign);
    expect(bends.filter((s, i) => i && s !== bends[i - 1])).toHaveLength(1);
    const wave = tidy(hand((t) => ({ x: 300 * t, y: 8 * Math.sin(5 * 2 * Math.PI * t) }), 0.5), 3, strip, 'lit')!;
    expect(Math.max(...wave.pts.map((p) => p.y))).toBeGreaterThan(5);
  });

  it('a sharp turn of the pen is rounded as far as the strip needs it', () => {
    const v = [...hand((t) => ({ x: 80 * t, y: 160 * t }), 0.5, 40), ...hand((t) => ({ x: 80 + 80 * t, y: 160 - 160 * t }), 0.5, 40)];
    const out = tidy(v, 5, strip, 'lit')!;
    expect(errors(alone(out.pts))).toEqual([]);
  });

  it('a tap is no line', () => {
    expect(tidy([{ x: 0, y: 0 }, { x: 1, y: 1 }], 5, strip, 'lit')).toBeNull();
  });
});

describe('path data', () => {
  it('splits into its lines, in the order the canvas counts them', () => {
    const d = 'M0 0L10 0M20 0A5 5 0 1 1 20 10A5 5 0 1 1 20 0ZM30 0L30 9';
    expect(splitPath(d)).toEqual(['M0 0L10 0', 'M20 0A5 5 0 1 1 20 10A5 5 0 1 1 20 0Z', 'M30 0L30 9']);
    const relative = 'M0 0l10 0m10 0l0 5';
    expect(splitPath(relative).map((s) => flattenPath(s)[0].pts[0])).toEqual([{ x: 0, y: 0 }, { x: 20, y: 0 }]);
    for (const t of [GHOST, ...UO_ARMED])
      for (const p of t.parts) expect(splitPath(p.d).length, `${t.id}/${p.name}`).toBe(flattenPath(p.d).length);
  });

  it('moves every point and keeps closed lines closed', () => {
    const [ring] = flattenPath(mapPath('M10 0A5 5 0 1 1 10 10A5 5 0 1 1 10 0Z', (p) => ({ x: -p.x, y: p.y })));
    expect(ring.closed).toBe(true);
    expect(polyLength(ring.pts)).toBeCloseTo(10 * Math.PI, 0);
  });
});
