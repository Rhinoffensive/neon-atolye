import { describe, it, expect } from 'vitest';
import { TEMPLATES } from '../src/core/templates';
import { ANIMATED_TEMPLATES } from '../src/core/animTemplates';
import { THEME_SETS, THEME_TEMPLATES, templatesOf } from '../src/core/sets';
import { UO, UO_SPELLS } from '../src/core/sets/uo';
import { circ, ink, mirrored, shift } from '../src/core/sets/kit';
import { word } from '../src/core/sets/letters';
import { planDesign } from '../src/core/plan/planner';
import { PRESET_COLORS, defaultProfile, defaultSettings, newDoc, stockOnHand } from '../src/core/model/defaults';
import { buildStrokes } from '../src/core/model/strokes';
import { flattenPath } from '../src/core/geom/svgpath';
import { rdp } from '../src/core/geom/polyline';
import type { Doc, PathItem } from '../src/core/model/types';

const ALL = [...ANIMATED_TEMPLATES, ...TEMPLATES, ...THEME_TEMPLATES];

/** Lay a template out as a document: one path item per part, one strip profile per colour. */
function templateDoc(id: string): Doc {
  const t = ALL.find((x) => x.id === id)!;
  const colors = [...new Set(t.parts.map((p) => p.color))];
  const profiles = colors.map((c, i) => defaultProfile({ id: `P${i}`, color: c }));
  const items: PathItem[] = t.parts.map((p, i) => ({
    id: `it${i}`,
    kind: 'path',
    name: p.name,
    profileId: `P${colors.indexOf(p.color)}`,
    x: 0,
    y: 0,
    rotation: 0,
    d: p.d,
    channel: p.channel,
  }));
  return { version: 1, name: t.name, profiles, items, settings: defaultSettings() };
}

describe('templates', () => {
  it('every template parses', () => {
    for (const t of ALL)
      for (const p of t.parts) expect(flattenPath(p.d).length, `${t.id}/${p.name}`).toBeGreaterThan(0);
  });

  it('closed outlines keep their shape when simplified for the canvas', () => {
    for (const t of ALL)
      for (const p of t.parts)
        for (const sp of flattenPath(p.d, 0.5).filter((s) => s.closed))
          expect(rdp(sp.pts, 0.03).length, `${t.id}/${p.name}`).toBeGreaterThan(4);
  });

  for (const t of ALL) {
    it(`${t.emoji} ${t.name} plans without errors at its default size`, () => {
      const doc = templateDoc(t.id);
      const r = planDesign(buildStrokes(doc, new Map()), doc.profiles, doc.settings);
      const errs = r.issues.filter((i) => i.severity === 'error');
      if (errs.length || process.env.SHOW)
        console.log(
          `${t.id}: ${r.pieces.length} parça\n  ` +
            r.issues
              .filter((i) => i.severity !== 'info')
              .map((i) => `${i.severity} ${i.message} @${i.at ? `${Math.round(i.at.x)},${Math.round(i.at.y)}` : ''}`)
              .join('\n  '),
        );
      expect(errs.map((e) => e.message)).toEqual([]);
    });
  }

  it('animated templates use all three outputs and come with the pattern that plays them', () => {
    expect(ANIMATED_TEMPLATES.length).toBeGreaterThanOrEqual(10);
    for (const t of ANIMATED_TEMPLATES) {
      expect(t.anim, t.id).toBeTruthy();
      const outs = new Set(t.parts.map((p) => p.channel).filter(Boolean));
      expect([...outs].sort(), t.id).toEqual(['B', 'G', 'R']);
      // something stays lit between the frames
      expect(t.parts.some((p) => !p.channel), t.id).toBe(true);
    }
    expect(new Set(ALL.map((t) => t.id)).size).toBe(ALL.length);
  });

  it('animated templates: every planned piece belongs to one frame (or the always-lit part)', () => {
    for (const t of ANIMATED_TEMPLATES) {
      const doc = templateDoc(t.id);
      const r = planDesign(buildStrokes(doc, new Map()), doc.profiles, doc.settings);
      const frames = new Set(r.pieces.map((p) => doc.items.find((i) => i.id === p.itemId)!.channel ?? '-'));
      expect([...frames].sort(), t.id).toEqual(['-', 'B', 'G', 'R']);
    }
  });

  it('🎚️ Ekolayzır: every bar and block is a loop that lights whole cut units', () => {
    const doc = templateDoc('equalizer');
    const r = planDesign(buildStrokes(doc, new Map()), doc.profiles, doc.settings);
    expect(r.pieces.length).toBe(19);
    for (const p of r.pieces) {
      expect(p.loop, `P${p.no}`).toBe(true);
      expect(p.darkTail, `P${p.no}`).toBeLessThan(0.5);
    }
  });
});

describe('Ultima Online set', () => {
  it('holds the whole spellbook, eight circles of eight in the order of the game', () => {
    const circles = UO.sections.filter((s) => s.id.startsWith('circle-'));
    expect(circles.map((c) => c.templates.length)).toEqual([8, 8, 8, 8, 8, 8, 8, 8]);
    expect(circles.flatMap((c) => c.templates)).toEqual(UO_SPELLS);
    expect(circles.map((c) => c.templates[0].name)).toEqual([
      'Clumsy',
      'Agility',
      'Bless',
      'Arch Cure',
      'Blade Spirits',
      'Dispel',
      'Chain Lightning',
      'Earthquake',
    ]);
    for (const s of UO_SPELLS) expect(s.words, s.id).toBeTruthy();
  });
});

describe('themed sets', () => {
  it('ids carry the prefix of their set and are used once', () => {
    for (const set of THEME_SETS)
      for (const t of templatesOf(set)) expect(t.id.startsWith(`${set.id}-`), t.id).toBe(true);
    expect(new Set(THEME_SETS.map((s) => s.id)).size).toBe(THEME_SETS.length);
    expect(new Set(ALL.map((t) => t.id)).size).toBe(ALL.length);
  });

  it('every part of a drawing lights something', () => {
    for (const t of THEME_TEMPLATES) {
      const strokes = buildStrokes(templateDoc(t.id), new Map());
      t.parts.forEach((p, i) => expect(strokes.some((s) => s.itemId === `it${i}`), `${t.id}/${p.name}`).toBe(true));
    }
  });

  for (const set of THEME_SETS)
    it(`${set.emoji} ${set.title}: every drawing can be built on its own from the strip on hand`, () => {
      for (const t of templatesOf(set)) {
        const doc = templateDoc(t.id);
        for (const p of doc.profiles) {
          const color = PRESET_COLORS.find((c) => c.color === p.color)?.name;
          p.stockMm = stockOnHand(color);
          // a colour that is not on hand would count as a 10 m roll
          expect(p.stockMm, `${t.id}: ${color}`).toBeLessThan(10000);
        }
        const r = planDesign(buildStrokes(doc, new Map()), doc.profiles, doc.settings);
        expect(r.issues.filter((i) => i.severity === 'error').map((i) => i.message), t.id).toEqual([]);
        // and fits the 100 x 70 cm board with 5 cm to spare on every side
        expect(r.bounds.maxX - r.bounds.minX, t.id).toBeLessThan(900);
        expect(r.bounds.maxY - r.bounds.minY, t.id).toBeLessThan(600);
      }
    });

  it('circles and closed letters light whole cut units: no dark end is left in the loop', () => {
    const profile = defaultProfile({ id: 'P0' });
    const tail = (d: string) => {
      const doc: Doc = { ...templateDoc(ALL[0].id), profiles: [profile], items: [{ id: 'a', kind: 'path', name: 'a', profileId: 'P0', x: 0, y: 0, rotation: 0, d }] };
      const { pieces } = planDesign(buildStrokes(doc, new Map()), doc.profiles, doc.settings);
      expect(pieces.length).toBe(1);
      return pieces[0].darkTail;
    };
    for (const r of [0, 1.3, 1.8, 2.6, 3.4, 4.6, 7, 12]) expect(tail(circ(22, 22, r)), `R${r}`).toBeLessThan(2);
    for (const c of 'O0D')
      for (const k of [1, 1.1, 1.45, 1.8, 2.1]) expect(tail(ink('', '', ...word(c, 22, 20, 0, k)).d), `${c} × ${k}`).toBeLessThan(2);
  });

  it('circles can be mirrored, moved and turned like any other line', () => {
    const at = (d: string) => {
      const pts = flattenPath(d)[0].pts;
      const mid = (v: number[]) => (Math.min(...v) + Math.max(...v)) / 2 / 11 + 22;
      return [mid(pts.map((p) => p.x)), mid(pts.map((p) => p.y))].map((v) => Math.round(v * 10) / 10);
    };
    expect(at(circ(10, 30, 3))).toEqual([10, 30]);
    expect(at(mirrored(circ(10, 30, 3)))).toEqual([34, 30]);
    expect(at(shift(circ(10, 0, 3), 22, 22, 1, 90))).toEqual([22, 32]);
  });
});

describe('default project', () => {
  it('opens with the equalizer for a 100 × 70 cm MDF, planned against the strip on hand', () => {
    const doc = newDoc();
    expect(doc.profiles.map((p) => `${p.name}: ${p.stockMm}`)).toEqual([
      'Mavi 6 mm: 3000',
      'Yeşil 6 mm: 2000',
      'Sarı 6 mm: 2000',
      'Amber 6 mm: 4000',
      'Kırmızı 6 mm: 3000',
    ]);
    const r = planDesign(buildStrokes(doc, new Map()), doc.profiles, doc.settings);
    // running short of strip is reported, anything else would be a design error
    expect(r.issues.filter((i) => i.severity === 'error' && i.code !== 'stock').map((i) => i.message)).toEqual([]);
    expect(r.pieces.length).toBe(19);
    for (const p of r.pieces) expect(p.darkTail, `P${p.no}`).toBeLessThan(0.5);
    // at least 5 cm of board left on every side
    expect(r.bounds.maxX - r.bounds.minX).toBeLessThan(900);
    expect(r.bounds.maxY - r.bounds.minY).toBeLessThan(600);
  });
});
