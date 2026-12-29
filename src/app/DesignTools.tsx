/**
 * Everything the design view needs at hand, at the bottom of the canvas at any window width: the tools,
 * above them what can be done with the selection, and above that the faces, packs and so on it can change.
 */
import { useMemo, type ReactNode } from 'react';
import { useStore } from './store';
import {
  addText,
  deleteSelection,
  duplicateSelection,
  fitChange,
  fitView,
  flipSelection,
  paintSelection,
  scaleSelection,
  smoothSelection,
  straightenSelection,
} from './actions';
import { choicesOf, pickChoice } from '../core/choices';
import { type Scope, arcOf, strokesOf } from '../core/edit';
import { polyLength } from '../core/geom/polyline';
import { flattenPath } from '../core/geom/svgpath';
import { boundsOf, boundsValid } from '../core/geom/vec';
import { PRESET_COLORS } from '../core/model/defaults';
import type { Item, TextItem } from '../core/model/types';
import type { ChoiceSet, NeonTemplate } from '../core/templates';
import { THEME_TEMPLATES } from '../core/sets';
import { FONT_LIST } from '../core/text/svgfont';

const ICONS: Record<string, ReactNode> = {
  select: <path d="M6 3l12 9-6 1 4 7-3 1-3-7-4 4z" />,
  line: <path d="M5 19L19 5M3.5 19a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M17.5 5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0" />,
  pen: <path d="M4 20l1-5L16 4l4 4L9 19zM13.5 6.5l4 4" />,
  text: <path d="M5 7V5h14v2M12 5v14M9 19h6" />,
  shapes: <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4l-5.3 3 1.2-6L3.4 9.3l6-.7z" />,
  undo: <path d="M8 5L4 9l4 4M4 9h10a5 5 0 0 1 0 10h-3" />,
  redo: <path d="M16 5l4 4-4 4M20 9H10a5 5 0 0 0 0 10h3" />,
  fit: <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />,
  copy: <path d="M9 9h11v11H9zM5 15H4V4h11v1" />,
  flip: <path d="M12 3v18M9 7L3 17h6zM15 7l6 10h-6z" />,
  trash: <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />,
  straight: <path d="M4 18L20 6" />,
  smooth: <path d="M3 15c4-9 6-9 9-3s5 6 9-3" />,
};
const Icon = ({ name }: { name: string }) => (
  <svg className="ico" viewBox="0 0 24 24" aria-hidden>
    {ICONS[name]}
  </svg>
);

/** Button of an action: its icon and name; a `plain` one goes without the name where there is little room. */
function Act({ icon, label, title, plain, danger, onClick }: { icon: string; label: string; title?: string; plain?: boolean; danger?: boolean; onClick: () => void }) {
  return (
    <button className={`act ${plain ? 'plain' : ''} ${danger ? 'danger' : ''}`} title={title ?? label} aria-label={label} onClick={onClick}>
      <Icon name={icon} />
      <span>{label}</span>
    </button>
  );
}

// ---------------------------------------------------------------- faces, packs and other choices

/** Part of a drawing around its options: the options in full light, the rest of it dimmed behind them. */
function OptionThumb({ t, set, parts }: { t: NeonTemplate; set: ChoiceSet; parts: NeonTemplate['parts'] }) {
  const box = useMemo(() => {
    const b = boundsOf(set.options.flatMap((o) => o.parts.flatMap((p) => flattenPath(p.d, 2).map((s) => s.pts))));
    const side = Math.max(b.maxX - b.minX, b.maxY - b.minY) + 34;
    return `${(b.minX + b.maxX - side) / 2} ${(b.minY + b.maxY - side) / 2} ${side} ${side}`;
  }, [set]);
  return (
    <svg viewBox={box} fill="none" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {t.parts.filter((p) => !p.choice).map((p, i) => (
        <path key={i} d={p.d} stroke={p.color} opacity={0.3} />
      ))}
      {parts.map((p, i) => (
        <path key={`o${i}`} d={p.d} stroke={p.color} />
      ))}
    </svg>
  );
}

/** Faces and packs of the selected drawing, or of the only one on the board that has any. */
export function LookPicker() {
  const items = useStore((s) => s.doc.items);
  const selectedItemId = useStore((s) => s.selectedItemId);
  const look = useStore((s) => s.look);
  const { update, select, set } = useStore.getState();
  const now = items.find((i) => i.id === selectedItemId);
  const groups = [...new Set(items.filter((i) => i.template).map((i) => i.groupId))].filter((g) => choicesOf(items, g).length);
  const groupId = now ? now.groupId : groups.length === 1 ? groups[0] : undefined;
  const choices = choicesOf(items, groupId);
  const open = choices.find((c) => c.set.id === look) ?? choices[0];
  if (!groupId || !open) return null;
  const t = THEME_TEMPLATES.find((x) => x.id === items.find((i) => i.groupId === groupId && i.template)!.template)!;
  const pick = (option: string) => {
    let stay: string | null = null;
    // a whole drawing in another size, not just a face or a pack
    if (option !== open.current && t.parts.every((p) => p.choice)) fitChange();
    update((d) => void (stay = pickChoice(d, groupId, open.set.id, option)));
    // it stays selected as it was, as a whole
    if (now) select(stay);
  };
  return (
    <div className="tray looks">
      <div className="look-tabs">
        {choices.map((c) => (
          <button key={c.set.id} className={c === open ? 'on' : ''} onClick={() => set({ look: c.set.id })}>
            {c.set.title}
          </button>
        ))}
      </div>
      {/* as wide for every tab, so that the tabs stay where they are */}
      <div className="look-row" style={{ width: Math.max(...choices.map((c) => c.set.options.length)) * 59 - 5 }}>
        {open.set.options.map((o) => (
          <button key={o.id} className={`look ${o.id === open.current ? 'on' : ''}`} title={o.label} aria-label={`${open.set.title}: ${o.label}`} onClick={() => pick(o.id)}>
            <OptionThumb t={t} set={open.set} parts={o.parts} />
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- colours

/** the strip on hand, in the order of the metres there are */
const ON_HAND = ['Amber', 'Kırmızı', 'Buz mavisi', 'Sarı', 'Yeşil'].map((n) => PRESET_COLORS.find((c) => c.name === n)!);

function Colors({ value, onPick }: { value?: string; onPick: (color: string) => void }) {
  const profiles = useStore((s) => s.doc.profiles);
  const more = profiles.filter((p) => !ON_HAND.some((c) => c.color === p.color.toLowerCase())).map((p) => ({ name: p.name, color: p.color }));
  return (
    <div className="colors">
      {[...ON_HAND, ...more].map((c) => (
        <button
          key={c.color + c.name}
          className={`swatch ${value?.toLowerCase() === c.color.toLowerCase() ? 'on' : ''}`}
          style={{ background: c.color, boxShadow: `0 0 8px ${c.color}` }}
          title={c.name}
          aria-label={c.name}
          onClick={() => onPick(c.color)}
        />
      ))}
    </div>
  );
}

// ---------------------------------------------------------------- the selection

const SCOPES: { id: Scope; label: string; title: string }[] = [
  { id: 'group', label: 'Tümü', title: 'Bütün çizim' },
  { id: 'part', label: 'Parça', title: 'Yalnız bu parça' },
  { id: 'line', label: 'Çizgi', title: 'Yalnız bu çizgi' },
];

function TextFields({ it }: { it: TextItem }) {
  const update = useStore((s) => s.update);
  const change = (fn: (x: TextItem) => void) =>
    update((d) => {
      const x = d.items.find((i) => i.id === it.id);
      if (x?.kind === 'text') fn(x);
    }, `text-${it.id}`);
  return (
    <>
      <input className="text" value={it.text} aria-label="Metin" autoFocus onFocus={(e) => e.target.select()} onChange={(e) => change((x) => void (x.text = e.target.value))} />
      <select value={it.fontId} aria-label="Font" onChange={(e) => change((x) => void (x.fontId = e.target.value))}>
        {FONT_LIST.map((f) => (
          <option key={f.id} value={f.id}>
            {f.label}
          </option>
        ))}
      </select>
    </>
  );
}

function SelectionBar({ it }: { it: Item }) {
  const { doc, strokes, scope, line, select, update } = useStore();
  const picked = strokesOf(strokes, doc.items, { itemId: it.id, scope, line });
  const inGroup = !!it.groupId && doc.items.some((i) => i.groupId === it.groupId && i.id !== it.id);
  const lines = strokes.filter((s) => s.itemId === it.id).length;
  const scopes = SCOPES.filter((s) => (s.id === 'group' ? inGroup : s.id === 'line' ? it.kind === 'path' && (lines > 1 || scope === 'line') : true));
  const whole = scope === 'group' && inGroup;
  const now = whole ? 'group' : scope === 'group' ? 'part' : scope;
  const b = boundsOf(picked.map((s) => s.pts));
  const cm = (mm: number) => Math.max(1, Math.round(mm / 10));
  const single = picked.length === 1 && it.kind === 'path' ? picked[0] : null;
  const arc = single && arcOf(single.pts, single.closed);
  const size = arc ? `${cm(polyLength(single.pts))} cm` : `${cm(b.maxX - b.minX)} × ${cm(b.maxY - b.minY)} cm`;
  const color = doc.profiles.find((p) => p.id === it.profileId)?.color;
  return (
    <div className="tray">
      {scopes.length > 1 && (
        <div className="seg" role="group" aria-label="Seçim">
          {scopes.map((s) => (
            <button key={s.id} className={now === s.id ? 'on' : ''} title={s.title} onClick={() => select(it.id, s.id, s.id === 'line' ? line : 0)}>
              {s.label}
            </button>
          ))}
        </div>
      )}
      {it.kind === 'text' && !whole && <TextFields key={it.id} it={it} />}
      {!whole && <Colors value={color} onPick={paintSelection} />}
      {boundsValid(b) && (
        <div className="size">
          <button title="Küçült" aria-label="Küçült" onClick={() => scaleSelection(1 / 1.05)}>
            −
          </button>
          <span>{size}</span>
          <button title="Büyüt" aria-label="Büyüt" onClick={() => scaleSelection(1.05)}>
            +
          </button>
        </div>
      )}
      {single && !single.closed && arc?.bow !== 0 && <Act icon="straight" label="Düzleştir" title="Uçları arasında düz çizgi yap" onClick={straightenSelection} />}
      {single && !arc && <Act icon="smooth" label="Yumuşat" title="Titremesini al" onClick={smoothSelection} />}
      <Act plain icon="copy" label="Çoğalt" title="Çoğalt (⌘D)" onClick={duplicateSelection} />
      {it.kind === 'path' && !(arc && arc.bow === 0) && <Act plain icon="flip" label="Çevir" title="Sağını soluna çevir" onClick={flipSelection} />}
      {!whole && inGroup && !it.template && (
        <button
          title="Artık çizimle birlikte taşınmasın"
          onClick={() =>
            update((d) => {
              const x = d.items.find((i) => i.id === it.id);
              if (x) delete x.groupId;
            })
          }
        >
          Ayır
        </button>
      )}
      <Act plain icon="trash" label="Sil" title="Sil (Delete)" danger onClick={deleteSelection} />
    </div>
  );
}

// ---------------------------------------------------------------- the bars

const HINTS = {
  line: 'Sürükle: düz çizgi. Boyu tam yanan birime oturur.',
  pen: 'Elle çiz: titremesi alınır; düzse düz çizgi, yuvarlaksa daire olur.',
};

export function DesignTools() {
  const tool = useStore((s) => s.tool);
  const drawColor = useStore((s) => s.drawColor);
  const past = useStore((s) => s.past.length);
  const future = useStore((s) => s.future.length);
  const it = useStore((s) => s.doc.items.find((i) => i.id === s.selectedItemId));
  const empty = useStore((s) => !s.doc.items.length);
  const { set, undo, redo } = useStore.getState();
  const main = (id: string, label: string, title: string, onClick: () => void, opts: { on?: boolean; off?: boolean } = {}) => (
    <button key={id} className={`tb ${opts.on ? 'on' : ''}`} title={title} disabled={opts.off} aria-pressed={opts.on} onClick={onClick}>
      <Icon name={id} />
      <span>{label}</span>
    </button>
  );
  return (
    <div className="tools">
      {tool === 'select' && it && <LookPicker />}
      {tool !== 'select' ? (
        <div className="tray">
          <Colors value={drawColor} onPick={(c) => set({ drawColor: c })} />
          <span className="hint">{HINTS[tool]}</span>
        </div>
      ) : it ? (
        <SelectionBar it={it} />
      ) : (
        <div className="tray">
          <span className="hint">
            {empty ? 'Boş bir pano: bir şablon seç, yazı yaz ya da çizgi çek.' : 'Bir çizime dokun: taşı, boyutlandır, parçasını değiştir.'}
          </span>
        </div>
      )}
      <div className="tray main">
        {main('select', 'Seç', 'Seç ve taşı (V)', () => set({ tool: 'select' }), { on: tool === 'select' })}
        {main('line', 'Çizgi', 'Düz çizgi çek (L)', () => set({ tool: 'line' }), { on: tool === 'line' })}
        {main('pen', 'Kalem', 'Elle çiz (P)', () => set({ tool: 'pen' }), { on: tool === 'pen' })}
        {main('text', 'Yazı', 'Yazı ekle', addText)}
        {main('shapes', 'Şablon', 'Hazır çizimler', () => set({ gallery: 'pick', tool: 'select' }))}
        <span className="sep" />
        {main('undo', 'Geri al', 'Geri al (⌘Z)', undo, { off: !past })}
        {main('redo', 'Yinele', 'Yinele (⇧⌘Z)', redo, { off: !future })}
        {main('fit', 'Sığdır', 'Tümünü göster (F)', () => fitView())}
      </div>
    </div>
  );
}

/** Whether the sign can be built as it is, with its size; opens the summary. */
export function PlanStatus() {
  const plan = useStore((s) => s.plan);
  const set = useStore((s) => s.set);
  if (!plan?.pieces.length) return null;
  const errors = plan.issues.filter((i) => i.severity === 'error');
  const { minX, maxX, minY, maxY } = plan.bounds;
  const cm = (mm: number) => Math.round(mm / 10);
  const strip = plan.stock.reduce((a, s) => a + s.usedMm, 0) / 1000;
  return (
    <button className={`status ${errors.length ? 'bad' : ''}`} title={errors[0]?.message ?? 'Özeti aç'} onClick={() => set({ panel: 'right' })}>
      <b>{errors.length ? `● ${errors.length} sorun` : '✓ Yapılabilir'}</b>
      <span>
        {errors[0]?.message ??
          `${cm(maxX - minX)} × ${cm(maxY - minY)} cm · ${strip.toLocaleString('tr-TR', { maximumFractionDigits: 1 })} m şerit`}
      </span>
    </button>
  );
}

