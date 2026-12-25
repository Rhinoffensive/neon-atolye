import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useStore, editSelection } from './store';
import { frameAt, ptsToD, subPts, shade } from './geomUi';
import type { Vec } from '../core/geom/vec';
import { boundsOf, boundsValid, deg, dist, heading, rad, sub } from '../core/geom/vec';
import { cumLengths } from '../core/geom/polyline';
import {
  type Arc,
  type Selection,
  arcMiddle,
  arcOf,
  arcPoints,
  bend,
  groupUnder,
  lineAt,
  magnet,
  membersOf,
  moveItems,
  pull,
  redraw,
  scaleItems,
  strokesOf,
  tidy,
  turnItems,
} from '../core/edit';
import { defaultProfile, profileFor, uid } from '../core/model/defaults';
import type { PathItem, StripProfile } from '../core/model/types';
import { withBoard } from '../core/board';

const cmNum = (mm: number) => (mm / 10).toLocaleString('tr-TR', { maximumFractionDigits: 1 });
const cmSize = (w: number, h: number) => `${cmNum(w)} × ${cmNum(h)} cm`;

/** Handle of the selection: a corner of its frame, the knob that turns it, or an end or the middle of a line. */
type Handle = 'nw' | 'ne' | 'sw' | 'se' | 'turn' | 'a' | 'b' | 'mid';

type Drag =
  | { mode: 'pan'; sx: number; sy: number; cx: number; cy: number; moved: boolean; tap?: () => void }
  | { mode: 'move'; sx: number; sy: number; from: Vec; moved: boolean; tap?: () => void }
  | { mode: 'scale'; c: Vec; from: Vec; w: number; h: number }
  | { mode: 'turn'; c: Vec; from: number; base: number }
  | { mode: 'arc'; arc: Arc; end: 'a' | 'b' | 'mid' }
  | { mode: 'line'; a: Vec }
  | { mode: 'pen'; pts: Vec[] }
  | { mode: 'pinch'; d0: number; m0: number; mid: Vec; cx: number; cy: number };

/** How the grabbed strokes look while they are dragged; the document changes when they are let go. */
type Live = { ids: Set<string> } & ({ dx: number; dy: number } | { k: number; c: Vec } | { turn: number; c: Vec });

const transformOf = (l: Live): string =>
  'dx' in l
    ? `translate(${l.dx} ${l.dy})`
    : 'k' in l
      ? `translate(${l.c.x} ${l.c.y}) scale(${l.k}) translate(${-l.c.x} ${-l.c.y})`
      : `rotate(${l.turn} ${l.c.x} ${l.c.y})`;

export function Canvas() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState({ w: 800, h: 600 });
  const cam = useStore((s) => s.cam);
  const view = useStore((s) => s.view);
  const tool = useStore((s) => s.tool);
  const doc = useStore((s) => s.doc);
  const strokes = useStore((s) => s.strokes);
  const plan = useStore((s) => s.plan);
  const selectedItemId = useStore((s) => s.selectedItemId);
  const scope = useStore((s) => s.scope);
  const line = useStore((s) => s.line);
  const selectedPieceId = useStore((s) => s.selectedPieceId);
  const drawColor = useStore((s) => s.drawColor);
  const setS = useStore((s) => s.set);
  const select = useStore((s) => s.select);
  const update = useStore((s) => s.update);
  const drag = useRef<Drag | null>(null);
  const pointers = useRef(new Map<number, Vec>());
  const [live, setLive] = useState<Live | null>(null);
  /** line being drawn or bent, and the stroke it stands for */
  const [draft, setDraft] = useState<{ pts: Vec[]; closed?: boolean; of?: string } | null>(null);
  const [note, setNote] = useState<{ at: Vec; text: string } | null>(null);
  const [over, setOver] = useState(false);

  // what was let go stays as it was dragged until the worker has sent the strokes of the changed document
  const waiting = useRef(false);
  const settle = () => {
    waiting.current = false;
    setLive(null);
    setDraft(null);
  };
  useLayoutEffect(() => {
    if (waiting.current) settle();
  }, [strokes]);
  /** run a change; `live` and `draft` go once its strokes are here */
  const commit = (change: () => void) => {
    const before = useStore.getState().doc;
    change();
    setNote(null);
    if (useStore.getState().doc === before) settle();
    else waiting.current = true;
  };

  useEffect(() => {
    const el = svgRef.current!;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth || 1, h: el.clientHeight || 1 }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const vb = {
    x: cam.cx - (size.w * cam.mmPerPx) / 2,
    y: cam.cy - (size.h * cam.mmPerPx) / 2,
    w: size.w * cam.mmPerPx,
    h: size.h * cam.mmPerPx,
  };
  const px = cam.mmPerPx;

  const toMm = (cx: number, cy: number): Vec => {
    const r = svgRef.current!.getBoundingClientRect();
    return { x: vb.x + (cx - r.left) * px, y: vb.y + (cy - r.top) * px };
  };

  // fit to content on first plan
  const fitted = useRef(false);
  useEffect(() => {
    if (fitted.current || !strokes.length || size.w < 10) return;
    fitted.current = true;
    fitView();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [strokes, size]);

  function fitView() {
    const { strokes: st, doc: d } = useStore.getState();
    const b = withBoard(boundsOf(st.map((s) => s.pts), 30), d.settings.board);
    if (!boundsValid(b)) return;
    // the bars at the bottom of the stage cover part of it, the status line its top
    // (leave room for all of them: more come up as soon as something is selected)
    const bars = document.querySelector<HTMLElement>('.tools');
    const [top, bottom] = bars ? [40, Math.max(size.h - bars.offsetTop + 8, Math.min(200, size.h * 0.3))] : [0, 0];
    const free = Math.max(120, size.h - top - bottom);
    const mm = Math.max(0.03, (b.maxX - b.minX) / (size.w * 0.9), (b.maxY - b.minY) / (free * (bars ? 0.94 : 0.85)));
    setS({ cam: { cx: (b.minX + b.maxX) / 2, cy: (b.minY + b.maxY) / 2 + ((bottom - top) / 2) * mm, mmPerPx: mm } });
  }
  useEffect(() => {
    const h = () => fitView();
    window.addEventListener('neon:fit', h);
    return () => window.removeEventListener('neon:fit', h);
  });

  const onWheel = (e: React.WheelEvent) => {
    const m = toMm(e.clientX, e.clientY);
    const f = Math.exp(e.deltaY * 0.0015);
    const mm = Math.min(20, Math.max(0.02, px * f));
    const k = mm / px;
    setS({ cam: { cx: m.x - (m.x - cam.cx) * k, cy: m.y - (m.y - cam.cy) * k, mmPerPx: mm } });
  };

  // -------------------------------------------------------------- selection

  const sel: Selection = { itemId: selectedItemId, scope, line };
  const picked = strokesOf(strokes, doc.items, sel);
  const pickedIds = new Set(picked.map((s) => s.id));
  /** the frame of a line that has just become an item of its own stays where it was until its strokes are here */
  const lastFrame = useRef<ReturnType<typeof boundsOf> | null>(null);
  const frame = (() => {
    if (!doc.items.some((i) => i.id === selectedItemId)) return null;
    const b = boundsOf(picked.map((s) => s.pts), 6);
    return boundsValid(b) ? b : waiting.current ? lastFrame.current : null;
  })();
  lastFrame.current = frame;
  const editing = view === 'design';
  /** a single line that is straight or an arc is changed by its ends and its middle, everything else by a frame */
  const arc = editing && picked.length === 1 && doc.items.find((i) => i.id === selectedItemId)?.kind === 'path' ? arcOf(picked[0].pts, picked[0].closed) : null;

  const hitPiece = (m: Vec): string | null => {
    if (!plan) return null;
    let best: string | null = null;
    let bd = 8 * px + 3;
    for (const pc of plan.pieces) {
      for (let i = 0; i < pc.pts.length; i += 2) {
        const d = dist(pc.pts[i], m);
        if (d < bd) {
          bd = d;
          best = pc.id;
        }
      }
    }
    return best;
  };

  // -------------------------------------------------------------- drawing

  const drawProfile = doc.profiles.find((p) => p.color.toLowerCase() === drawColor.toLowerCase());
  const drawStrip = drawProfile ?? doc.profiles[0] ?? defaultProfile();
  const ends = doc.settings.freeEndMode;
  /** a free end of a line in the same colour that lies under the pointer: the new line goes on from there */
  const endAt = (m: Vec, but?: Vec): Vec | null => {
    if (!drawProfile) return null;
    let best: Vec | null = null;
    let near = 10 * px;
    for (const s of strokes)
      if (!s.closed && s.profileId === drawProfile.id)
        for (const e of [s.pts[0], s.pts[s.pts.length - 1]]) {
          const d = dist(e, m);
          if (d < near && !(but && dist(but, e) < 1)) [near, best] = [d, e];
        }
    return best;
  };
  const lineTo = (a: Vec, m: Vec, free: boolean) => {
    const end = endAt(m, a);
    const l = end ? { a, b: end } : pull(a, m, 0, drawStrip, ends, free);
    return { pts: [l.a, l.b], text: end ? 'uca bağlanır' : `${cmNum(dist(l.a, l.b))} cm` };
  };

  function addLine(pts: Vec[], closed: boolean) {
    const id = uid('path');
    const groupId = groupUnder(pts, strokes, doc.items);
    commit(() =>
      update((d) => {
        const it: PathItem = { id, kind: 'path', name: 'Çizim', profileId: profileFor(d, drawColor).id, x: 0, y: 0, rotation: 0, d: '', ...(groupId ? { groupId } : {}) };
        redraw(it, pts, closed);
        d.items.push(it);
      }),
    );
    select(id, 'part');
    setS({ tool: 'select' });
  }

  // -------------------------------------------------------------- pointer

  const startPan = (e: React.PointerEvent, tap?: () => void) => {
    drag.current = { mode: 'pan', sx: e.clientX, sy: e.clientY, cx: cam.cx, cy: cam.cy, moved: false, tap };
  };

  const startHandle = (h: Handle, m: Vec) => {
    if (h === 'a' || h === 'b' || h === 'mid') {
      if (arc) drag.current = { mode: 'arc', arc, end: h };
      return;
    }
    if (!frame) return;
    const c = { x: (frame.minX + frame.maxX) / 2, y: (frame.minY + frame.maxY) / 2 };
    if (h === 'turn') {
      drag.current = { mode: 'turn', c, from: heading(sub(m, c)), base: doc.items.find((i) => i.id === selectedItemId)?.rotation ?? 0 };
      return;
    }
    // the corner across stays where it is
    const across = { x: h[1] === 'w' ? frame.maxX : frame.minX, y: h[0] === 'n' ? frame.maxY : frame.minY };
    drag.current = { mode: 'scale', c: across, from: m, w: frame.maxX - frame.minX - 12, h: frame.maxY - frame.minY - 12 };
  };

  const onPointerDown = (e: React.PointerEvent) => {
    svgRef.current!.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (waiting.current) settle();
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      drag.current = {
        mode: 'pinch',
        d0: dist(a, b),
        m0: px,
        mid: toMm((a.x + b.x) / 2, (a.y + b.y) / 2),
        cx: cam.cx,
        cy: cam.cy,
      };
      setDraft(null);
      setLive(null);
      setNote(null);
      return;
    }
    const m = toMm(e.clientX, e.clientY);
    if (e.button === 1 || e.button === 2 || e.altKey) return startPan(e);
    const tol = (e.pointerType === 'touch' ? 16 : 9) * px;

    if (editing && tool !== 'select') {
      const a = endAt(m) ?? m;
      drag.current = tool === 'line' ? { mode: 'line', a } : { mode: 'pen', pts: [a] };
      setDraft({ pts: [a] });
      return;
    }
    const handle = (e.target as Element).closest('[data-h]')?.getAttribute('data-h') as Handle | undefined;
    if (editing && handle) return startHandle(handle, m);

    const pieceId = view === 'plan' || view === 'build' ? hitPiece(m) : null;
    const hit = lineAt(strokes, m, tol) ?? (pieceId ? { itemId: plan!.pieces.find((p) => p.id === pieceId)!.itemId, line: 0 } : null);
    const item = doc.items.find((i) => i.id === hit?.itemId);
    // the preview and the building steps show the sign, they do not change it
    if (view === 'preview' || view === 'build') {
      if (view === 'build') setS({ selectedPieceId: pieceId });
      return startPan(e, () => select(item?.id ?? null));
    }
    if (view === 'plan') setS({ selectedPieceId: pieceId });

    const move = (tap?: () => void) => {
      drag.current = { mode: 'move', sx: e.clientX, sy: e.clientY, from: m, moved: false, tap };
    };
    if (!hit || !item) {
      const inFrame = editing && frame && m.x > frame.minX && m.x < frame.maxX && m.y > frame.minY && m.y < frame.maxY;
      const inSight = frame && frame.minX > vb.x && frame.maxX < vb.x + vb.w && frame.minY > vb.y && frame.maxY < vb.y + vb.h;
      const out = () => (scope === 'group' || !inFrame ? select(null) : select(selectedItemId, 'group'));
      // the whole drawing is easy to grab anywhere, as long as it leaves some canvas to pan
      return inFrame && inSight ? move(out) : startPan(e, out);
    }
    const now = doc.items.find((i) => i.id === selectedItemId);
    const members = new Set(membersOf(doc.items, sel).map((i) => i.id));
    const lines = strokes.filter((s) => s.itemId === item.id).length;
    const related = now && (now.id === item.id || (!!now.groupId && now.groupId === item.groupId));
    if (!editing || !related) {
      select(item.id, 'group');
      return move();
    }
    // another click on what is selected takes hold of less of it: the drawing, a part, a line
    if (scope === 'group' && members.size > 1) return move(() => select(item.id, 'part'));
    if (scope === 'line') {
      select(item.id, 'line', hit.line);
      return move();
    }
    const deeper = item.kind === 'path' && lines > 1 ? () => select(item.id, 'line', hit.line) : undefined;
    const wasIn = members.has(item.id);
    select(item.id, 'part');
    move(wasIn ? deeper : undefined);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (pointers.current.has(e.pointerId)) pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const d = drag.current;
    const m = toMm(e.clientX, e.clientY);
    if (!d) {
      if (e.pointerType === 'mouse') setOver(editing && tool === 'select' && !!lineAt(strokes, m, 9 * px));
      return;
    }
    if (d.mode === 'pinch') {
      const [a, b] = [...pointers.current.values()];
      if (!a || !b) return;
      const mm = Math.min(20, Math.max(0.02, (d.m0 * d.d0) / Math.max(1, dist(a, b))));
      const k = mm / d.m0;
      setS({ cam: { cx: d.mid.x - (d.mid.x - d.cx) * k, cy: d.mid.y - (d.mid.y - d.cy) * k, mmPerPx: mm } });
      return;
    }
    if (d.mode === 'pan' || d.mode === 'move') {
      const far = Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > (e.pointerType === 'touch' ? 8 : 3);
      if (!d.moved && !far) return;
      d.moved = true;
      if (d.mode === 'pan') setS({ cam: { ...cam, cx: d.cx - (e.clientX - d.sx) * px, cy: d.cy - (e.clientY - d.sy) * px } });
      else setLive({ ids: pickedIds, dx: Math.round(m.x - d.from.x), dy: Math.round(m.y - d.from.y) });
      return;
    }
    if (d.mode === 'scale') {
      const reach = sub(d.from, d.c);
      const along = sub(m, d.c);
      const raw = (along.x * reach.x + along.y * reach.y) / (reach.x ** 2 + reach.y ** 2);
      // nothing under 2 cm
      const k = Math.min(8, Math.max(raw, 20 / Math.max(d.w, d.h, 20)));
      setLive({ ids: pickedIds, k, c: d.c });
      setNote({ at: m, text: cmSize(d.w * k, d.h * k) });
    } else if (d.mode === 'turn') {
      const by = deg(heading(sub(m, d.c)) - d.from);
      const turn = Math.round(deg(magnet(rad(d.base + by), 15, 4)) - d.base);
      setLive({ ids: pickedIds, turn, c: d.c });
      setNote({ at: m, text: `${((((d.base + turn + 180) % 360) + 360) % 360) - 180}°` });
    } else if (d.mode === 'arc') {
      const strip = profOf(picked[0]?.profileId ?? '');
      const { a, b, bow } = d.arc;
      const next =
        d.end === 'mid' ? bend(d.arc, m, strip, ends) : d.end === 'b' ? pull(a, m, bow, strip, ends, e.shiftKey) : pull(b, m, -bow, strip, ends, e.shiftKey);
      const pts = arcPoints(next);
      setDraft({ pts: d.end === 'a' ? pts.reverse() : pts, of: picked[0]?.id });
      setNote({ at: m, text: `${cmNum(cumLengths(pts).at(-1)!)} cm` });
    } else if (d.mode === 'line') {
      if (dist(m, d.a) < 4 * px) return;
      const l = lineTo(d.a, m, e.shiftKey);
      setDraft({ pts: l.pts });
      setNote({ at: m, text: l.text });
    } else if (dist(m, d.pts[d.pts.length - 1]) > 1.5 * px) {
      d.pts.push(m);
      setDraft({ pts: [...d.pts] });
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    const d = drag.current;
    drag.current = null;
    if (!d || e.type === 'pointercancel') {
      settle();
      setNote(null);
      return;
    }
    if ((d.mode === 'pan' || d.mode === 'move') && !d.moved) d.tap?.();
    if (d.mode === 'pan' || d.mode === 'pinch') return;
    if (d.mode === 'line' || d.mode === 'pen') {
      const pts = draft?.pts ?? [];
      const shake = 7 * px;
      const done = d.mode === 'line' ? { pts, closed: false } : tidy(pts, shake, drawStrip, ends);
      if (done && done.pts.length > 1) {
        setDraft(done);
        addLine(done.pts, done.closed);
      } else settle();
      setNote(null);
      return;
    }
    if (d.mode === 'arc') {
      const pts = draft?.pts;
      if (pts) commit(() => editSelection(([it]) => it.kind === 'path' && redraw(it, pts, false)));
      return;
    }
    if (!live) return;
    commit(() =>
      editSelection((items) => {
        if ('dx' in live) moveItems(items, live.dx, live.dy);
        else if ('k' in live) scaleItems(items, live.k, live.c);
        else turnItems(items, live.turn, live.c);
      }),
    );
  };

  const profiles = useMemo(() => new Map(doc.profiles.map((p) => [p.id, p])), [doc.profiles]);
  const profOf = (id: string): StripProfile => profiles.get(id) ?? doc.profiles[0];

  const pieceEls = useMemo(() => {
    if (!plan) return null;
    return plan.pieces.map((pc) => {
      const p = profOf(pc.profileId);
      const cum = cumLengths(pc.pts);
      const marks: { a: Vec; b: Vec; k: number; cut: boolean }[] = [];
      const tick = (s: number, k: number, cut: boolean) => {
        const f = frameAt(pc.pts, s, cum);
        const h = p.width / 2 + 2.5;
        marks.push({ a: { x: f.p.x - f.n.x * h, y: f.p.y - f.n.y * h }, b: { x: f.p.x + f.n.x * h, y: f.p.y + f.n.y * h }, k, cut });
      };
      const tail = pc.darkTail > 0.3;
      for (let k = 0; k <= pc.units; k++) tick(pc.capStart + k * p.cutUnit, k, k === 0 || (k === pc.units && !tail));
      if (tail) tick(pc.capStart + pc.stripLength, -1, true);
      return {
        pc,
        p,
        body: ptsToD(pc.pts),
        lit: ptsToD(subPts(pc.pts, pc.litStart, pc.litEnd)),
        marks,
        start: frameAt(pc.pts, 0, cum),
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plan, profiles]);

  const strokeEls = useMemo(
    () => strokes.map((s) => ({ s, d: ptsToD(s.pts, 0.03) + (s.closed ? 'Z' : '') })),
    [strokes],
  );

  /** width a line is drawn with in the design view: the lit face of its strip, never thinner than 2.5 pixels */
  const tube = (profileId: string) => Math.max(2.5 * px, profOf(profileId).width * 0.75);
  /** round handle with a larger, invisible one around it for the finger */
  const handle = (h: Handle, at: Vec) => (
    <g key={h} data-h={h} transform={`translate(${at.x} ${at.y}) scale(${px})`} className={`handle h-${h}`}>
      <circle r={16} className="reach" />
      <circle r={h === 'mid' ? 5 : 6.5} className="knob" />
    </g>
  );

  const board = doc.settings.board;
  const showLabels = px < 0.45;
  const gridMinor = px < 0.25 ? 10 : px < 1.5 ? 50 : 100;

  return (
    <svg
      ref={svgRef}
      className={`canvas ${editing && tool !== 'select' ? 'drawing' : ''} ${over ? 'over' : ''}`}
      viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
      onWheel={onWheel}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onContextMenu={(e) => e.preventDefault()}
    >
      <defs>
        <pattern id="grid" width={gridMinor} height={gridMinor} patternUnits="userSpaceOnUse">
          <path d={`M${gridMinor} 0L0 0 0 ${gridMinor}`} fill="none" stroke="var(--grid)" strokeWidth={px} />
        </pattern>
        <pattern id="grid5" width={gridMinor * 5} height={gridMinor * 5} patternUnits="userSpaceOnUse">
          <rect width={gridMinor * 5} height={gridMinor * 5} fill="url(#grid)" />
          <path d={`M${gridMinor * 5} 0L0 0 0 ${gridMinor * 5}`} fill="none" stroke="var(--grid-major)" strokeWidth={px} />
        </pattern>
        {/* user-space region: a straight line has an empty bounding box and would vanish */}
        <filter id="glow" filterUnits="userSpaceOnUse" x={vb.x} y={vb.y} width={vb.w} height={vb.h}>
          <feGaussianBlur stdDeviation={Math.max(1.5, 2.5)} result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect x={vb.x} y={vb.y} width={vb.w} height={vb.h} fill={view === 'preview' ? 'transparent' : 'url(#grid5)'} />
      {view !== 'preview' && (
      <>

      {/* backing board (MDF) under everything */}
      {board && (
        <g>
          <rect
            x={board.x}
            y={board.y}
            width={board.w}
            height={board.h}
            fill={board.color}
            fillOpacity={0.45}
            stroke="var(--board)"
            strokeWidth={1.5 * px}
          />
          <text transform={`translate(${board.x} ${board.y}) scale(${px})`} y={-6} className="board-label">
            MDF {cmNum(board.w)} × {cmNum(board.h)} cm
          </text>
        </g>
      )}

      {/* hot spots under everything */}
      {view === 'plan' &&
        plan?.hotspots.map((h, i) => (
          <path
            key={`hs${i}`}
            d={ptsToD(h.pts)}
            fill="none"
            stroke={h.severity === 'error' ? 'var(--err)' : 'var(--warn)'}
            strokeOpacity={h.severity === 'error' ? 0.5 : 0.2}
            strokeWidth={14}
            strokeLinecap="round"
          />
        ))}

      {/* what is selected inside a drawing stands out from the rest of it */}
      {editing && tool === 'select' && scope !== 'group' && picked.map((p) => (
        <path
          key={p.id}
          d={ptsToD(p.pts, 0.03) + (p.closed ? 'Z' : '')}
          transform={live?.ids.has(p.id) ? transformOf(live) : undefined}
          className="picked"
          strokeWidth={tube(p.profileId) + 5 * px}
          opacity={draft?.of === p.id ? 0 : undefined}
        />
      ))}

      {/* design lines: about as wide as the strip lights, one glow for all of them */}
      <g filter={editing ? 'url(#glow)' : undefined}>
        {strokeEls.map(({ s, d }) => (
          <path
            key={s.id}
            d={d}
            transform={live?.ids.has(s.id) ? transformOf(live) : undefined}
            fill="none"
            stroke={editing ? profOf(s.profileId).color : 'var(--centre)'}
            strokeWidth={editing ? tube(s.profileId) : px}
            strokeDasharray={editing ? undefined : `${4 * px} ${3 * px}`}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={draft?.of === s.id ? 0.15 : undefined}
          />
        ))}
        {draft && draft.pts.length > 1 && (
          <path
            d={ptsToD(draft.pts, 0) + (draft.closed ? 'Z' : '')}
            fill="none"
            stroke={draft.of ? profOf(picked[0]?.profileId ?? '').color : drawColor}
            strokeWidth={tube(drawStrip.id)}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </g>

      {(view === 'plan' || view === 'build') && plan && (
        <g>
          {plan.wires.map((w, i) => (
            <line
              key={`w${i}`}
              x1={w.a.x}
              y1={w.a.y}
              x2={w.b.x}
              y2={w.b.y}
              stroke="var(--wire)"
              strokeWidth={1.2 * px}
              strokeDasharray={`${6 * px} ${4 * px}`}
            />
          ))}
          {pieceEls?.map(({ pc, p, body, lit, marks }) => (
            <g
              key={pc.id}
              transform={live?.ids.has(`${pc.itemId}#0`) ? transformOf(live) : undefined}
              opacity={selectedPieceId && selectedPieceId !== pc.id ? (view === 'build' ? 0.25 : 0.55) : 1}
            >
              {selectedPieceId === pc.id && (
                <path d={body} fill="none" stroke="var(--sel)" strokeWidth={p.width + 3} strokeLinejoin="round" />
              )}
              <path d={body} fill="none" stroke={shade(p.color, 0.32)} strokeWidth={p.width} strokeLinejoin="round" />
              <path d={lit} fill="none" stroke={p.color} strokeWidth={p.width * 0.62} strokeLinejoin="round" />
              {marks.map((m) => (
                <line
                  key={m.k}
                  x1={m.a.x}
                  y1={m.a.y}
                  x2={m.b.x}
                  y2={m.b.y}
                  stroke={m.cut ? 'var(--cut-end)' : 'var(--mark)'}
                  strokeWidth={m.cut ? 1.6 * px : 0.9 * px}
                />
              ))}
            </g>
          ))}
          {plan.holes.map((h) => (
            <circle key={h.id} cx={h.at.x} cy={h.at.y} r={h.diameter / 2} fill="none" stroke="var(--hole)" strokeWidth={px} />
          ))}
          <g transform={`translate(${plan.entry.x} ${plan.entry.y}) scale(${px})`}>
            <rect x={-7} y={-7} width={14} height={14} rx={3} fill="var(--panel)" stroke="var(--wire)" />
            <text y={4} textAnchor="middle" className="badge-text">
              ⚡
            </text>
          </g>
          {pieceEls?.map(({ pc, start }) => (
            <g
              key={`n${pc.id}`}
              transform={`translate(${start.p.x - start.t.x * 9 * px} ${start.p.y - start.t.y * 9 * px}) scale(${px})`}
            >
              <circle r={9} className={pc.id === selectedPieceId ? 'badge badge-sel' : 'badge'} />
              <text y={3.5} textAnchor="middle" className="badge-text">
                {pc.no}
              </text>
            </g>
          ))}
          {showLabels &&
            pieceEls?.map(({ pc, marks }) =>
              marks
                .filter((m) => !m.cut && m.k > 0)
                .map((m) => (
                  <text
                    key={`ml${pc.id}${m.k}`}
                    x={m.b.x}
                    y={m.b.y}
                    fontSize={7 * px}
                    className="mark-label"
                    textAnchor="middle"
                  >
                    {m.k}
                  </text>
                )),
            )}
        </g>
      )}

      {/* where something is wrong; while designing only what keeps the sign from being built */}
      {(view === 'design' || view === 'plan' || view === 'build') &&
        !live &&
        !draft &&
        plan?.issues
          .filter((i) => i.at && (i.severity === 'error' || (i.severity === 'warn' && !editing)))
          .map((i) => (
            <g key={i.id} transform={`translate(${i.at!.x} ${i.at!.y}) scale(${px})`}>
              <circle r={editing ? 15 : 11} fill="none" stroke={i.severity === 'error' ? 'var(--err)' : 'var(--warn)'} strokeWidth={2} />
              <title>{i.message}</title>
            </g>
          ))}

      </>
      )}
      {frame && (view === 'design' || view === 'plan') && !(arc || draft) && (
        <g transform={live ? transformOf(live) : undefined}>
          <rect
            x={frame.minX}
            y={frame.minY}
            width={frame.maxX - frame.minX}
            height={frame.maxY - frame.minY}
            className="frame"
            strokeWidth={px}
            strokeDasharray={editing ? undefined : `${5 * px} ${4 * px}`}
          />
          {editing && tool === 'select' && (
            <>
              <line
                x1={(frame.minX + frame.maxX) / 2}
                y1={frame.minY}
                x2={(frame.minX + frame.maxX) / 2}
                y2={frame.minY - 24 * px}
                className="frame"
                strokeWidth={px}
              />
              {handle('turn', { x: (frame.minX + frame.maxX) / 2, y: frame.minY - 24 * px })}
              {handle('nw', { x: frame.minX, y: frame.minY })}
              {handle('ne', { x: frame.maxX, y: frame.minY })}
              {handle('sw', { x: frame.minX, y: frame.maxY })}
              {handle('se', { x: frame.maxX, y: frame.maxY })}
            </>
          )}
        </g>
      )}
      {arc && tool === 'select' && !draft && (
        <g transform={live ? transformOf(live) : undefined}>
          {handle('mid', arcMiddle(arc))}
          {handle('a', arc.a)}
          {handle('b', arc.b)}
        </g>
      )}
      {note && (
        <g transform={`translate(${note.at.x} ${note.at.y}) scale(${px})`} className="note">
          <rect x={14} y={-34} width={note.text.length * 7 + 16} height={24} rx={6} />
          <text x={22} y={-18}>
            {note.text}
          </text>
        </g>
      )}
    </svg>
  );
}
