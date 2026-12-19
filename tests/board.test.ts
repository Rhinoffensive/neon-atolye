import { describe, it, expect } from 'vitest';
import { newDoc, normalizeDoc } from '../src/core/model/defaults';
import { planDesign } from '../src/core/plan/planner';
import { buildStrokes } from '../src/core/model/strokes';
import { boardMargins, neonBounds } from '../src/core/board';
import { planToSvg } from '../src/core/export/svg';
import { buildTemplatePdf } from '../src/core/export/pdf';
import type { Doc } from '../src/core/model/types';

const plan = (doc: Doc) => planDesign(buildStrokes(doc, new Map()), doc.profiles, doc.settings);
const widthIn = (doc: Doc) => (id: string) => doc.profiles.find((p) => p.id === id)!.width;

describe('MDF board', () => {
  it('the starting project sits centred on a 100 × 70 cm board with room on every side', () => {
    const doc = newDoc();
    const r = plan(doc);
    const bd = doc.settings.board!;
    expect([bd.w, bd.h]).toEqual([1000, 700]);
    const m = boardMargins(bd, neonBounds(r.pieces, widthIn(doc)));
    for (const v of Object.values(m)) expect(v).toBeGreaterThan(50);
    expect(Math.abs(m.left - m.right)).toBeLessThan(2);
    expect(Math.abs(m.top - m.bottom)).toBeLessThan(2);
    expect(r.issues.some((i) => i.code === 'board')).toBe(false);
  });

  it('reports neon hanging over the edge of a board that is too small', () => {
    const doc = newDoc();
    const bd = doc.settings.board!;
    doc.settings.board = { ...bd, x: bd.x + 100, w: bd.w - 200 }; // 80 cm wide, same centre
    const err = plan(doc).issues.find((i) => i.code === 'board');
    expect(err?.severity).toBe('error');
    expect(err?.message).toMatch(/solda \d+ mm, sağda \d+ mm/);
  });

  it('projects saved before boards existed open without one', () => {
    const doc = newDoc();
    const { board: _board, ...old } = doc.settings;
    expect(normalizeDoc({ ...doc, settings: old as Doc['settings'] }).settings.board).toBeNull();
  });

  it('the SVG and the 1:1 template cover the whole board', () => {
    const doc = newDoc();
    const r = plan(doc);
    const svg = planToSvg(doc, r);
    expect(svg).toContain('inkscape:label="MDF pano (kenar)"');
    const [, , w, h] = svg.match(/viewBox="([^"]+)"/)![1].split(' ').map(Number);
    expect(w).toBeGreaterThan(1000);
    expect(h).toBeGreaterThan(700);
    expect(buildTemplatePdf(doc, r, null).byteLength).toBeGreaterThan(10000);
  });
});
