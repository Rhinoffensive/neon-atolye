import { Fragment, useMemo, useRef, useState, type CSSProperties } from 'react';
import { useStore } from './store';
import { fitView } from './actions';
import { TEMPLATES, templateBounds, type NeonTemplate } from '../core/templates';
import { ANIMATED_TEMPLATES } from '../core/animTemplates';
import { THEME_SETS, templatesOf, type ThemeSet } from '../core/sets';
import { flattenPath } from '../core/geom/svgpath';
import { boundsOf, boundsValid } from '../core/geom/vec';
import { defaultSettings, profileFor, uid } from '../core/model/defaults';
import { stepSeconds } from '../core/controller';
import type { Doc, PathItem } from '../core/model/types';

/**
 * Put a template into the design: next to what is there, or (fresh) as a new project of its own.
 * Parts of animated templates keep their controller output.
 */
export function insertTemplate(t: NeonTemplate, fresh = false): void {
  const st = useStore.getState();
  const tb = templateBounds(t, (d) => flattenPath(d, 2));
  const b = boundsOf(fresh ? [] : st.strokes.map((s) => s.pts));
  // to the right of what is already there, top aligned
  const x = Math.round(boundsValid(b) ? b.maxX + 80 - tb.minX : -tb.minX);
  const y = Math.round(boundsValid(b) ? b.minY - tb.minY : -tb.minY);
  const groupId = uid('grp');
  const ids: string[] = [];
  const add = (d: Doc) => {
    for (const part of t.parts) {
      const prof = profileFor(d, part.color);
      const item: PathItem = {
        id: uid('path'),
        kind: 'path',
        name: t.parts.length > 1 ? `${t.name} · ${part.name}` : t.name,
        profileId: prof.id,
        x,
        y,
        rotation: 0,
        d: part.d,
        groupId,
        template: t.id,
        ...(part.channel ? { channel: part.channel } : {}),
        ...(part.choice ? { choice: part.choice } : {}),
      };
      ids.push(item.id);
      d.items.push(item);
    }
  };
  if (fresh) {
    const d: Doc = { version: 1, name: t.name, profiles: [], items: [], settings: defaultSettings() };
    add(d);
    st.replaceDoc(d);
  } else st.update(add);
  st.select(ids[0]);
  st.set({ selectedPieceId: null, tool: 'select', view: 'design' });
  fitView(250);
}

/** Preview of a template; the frames of an animated one take turns as on the remote. */
function Thumb({ t }: { t: NeonTemplate }) {
  const b = useMemo(() => templateBounds(t, (d) => flattenPath(d, 2)), [t]);
  const pad = 14;
  const x = b.minX - pad;
  const y = b.minY - pad;
  const w = b.maxX - b.minX + 2 * pad;
  const h = b.maxY - b.minY + 2 * pad;
  const a = t.anim;
  const style = a ? ({ '--cycle': `${(3 * stepSeconds(a.mode, a.speed)).toFixed(2)}s` } as CSSProperties) : undefined;
  const glow = `url(#g-${t.id})`;
  return (
    <div className={`tpl-thumb ${a?.mode ?? ''}`} style={style}>
      <svg viewBox={`${x} ${y} ${w} ${h}`}>
        <defs>
          {/* user-space region: a straight line has an empty bounding box and would vanish */}
          <filter id={`g-${t.id}`} filterUnits="userSpaceOnUse" x={x} y={y} width={w} height={h}>
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* one glow for the whole drawing; animated frames fade on their own, so each has its own */}
        <g fill="none" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" filter={a ? undefined : glow}>
          {t.parts.map((p, i) => (
            <path key={i} className={p.channel ? `ch ch-${p.channel}` : undefined} d={p.d} stroke={p.color} filter={a ? glow : undefined} />
          ))}
        </g>
      </svg>
    </div>
  );
}

function Card({ t, onPick }: { t: NeonTemplate; onPick: (t: NeonTemplate) => void }) {
  const tip = t.anim?.tip ?? t.tip;
  return (
    <button className="tpl-card" onClick={() => onPick(t)}>
      <Thumb t={t} />
      <span>
        {t.emoji} {t.name}
      </span>
      {t.words && <em>{t.words}</em>}
      {tip && <small className="muted">{tip}</small>}
    </button>
  );
}

function Grid({ list, columns, onPick }: { list: NeonTemplate[]; columns?: number; onPick: (t: NeonTemplate) => void }) {
  return (
    <div className="tpl-grid" style={columns ? { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` } : undefined}>
      {list.map((t) => (
        <Card key={t.id} t={t} onPick={onPick} />
      ))}
    </div>
  );
}

/** The tab of the drawings that belong to no theme. */
const GENERAL = 'general';
/** The gallery opens on the set that was looked at last; the first one opens the site. */
let lastSet = THEME_SETS[0].id;

/** `start`: the opening screen; a pick becomes a project of its own, or the last one goes on. */
export function TemplateGallery({ start, onClose }: { start: boolean; onClose: () => void }) {
  const docName = useStore((s) => s.doc.name);
  const [fresh, setFresh] = useState(start);
  const [setId, setSetId] = useState(lastSet);
  const set = THEME_SETS.find((s) => s.id === setId);
  const show = (id: string) => {
    lastSet = id;
    setSetId(id);
  };
  const pick = (t: NeonTemplate) => {
    insertTemplate(t, fresh);
    onClose();
  };
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <header>
          <b>{!start ? 'Şablonlar' : set ? `${set.emoji} ${set.title} neonları` : 'Hazır neonlar'}</b>
          <span className="muted small">
            {start ? 'Bir çizim seç; rengini, boyunu, parçalarını sen değiştir' : '6 mm şerit için çizildi, hepsi planlayıcıdan hatasız geçer'}
          </span>
          <button className="icon" title="Kapat" onClick={onClose}>
            ✕
          </button>
        </header>
        {start && (
          <button className="accent tpl-continue" onClick={onClose}>
            Projeme devam et: {docName} →
          </button>
        )}
        <div className="tpl-where">
          <span className="muted small">Seçtiğin şablon:</span>
          <button className={fresh ? '' : 'on'} onClick={() => setFresh(false)}>
            Projeye eklensin
          </button>
          <button className={fresh ? 'on' : ''} onClick={() => setFresh(true)}>
            Yeni proje olsun
          </button>
        </div>
        <div className="tpl-where">
          <span className="muted small">Set:</span>
          {THEME_SETS.map((s) => (
            <button key={s.id} className={s.id === setId ? 'on' : ''} onClick={() => show(s.id)}>
              {s.emoji} {s.short} ({templatesOf(s).length})
            </button>
          ))}
          <button className={setId === GENERAL ? 'on' : ''} onClick={() => show(GENERAL)}>
            Genel ({ANIMATED_TEMPLATES.length + TEMPLATES.length})
          </button>
        </div>
        {set ? <ThemeSetView key={set.id} set={set} onPick={pick} /> : <GeneralSet onPick={pick} />}
        <p className="hint">Ekledikten sonra köşesinden tutup boyutlandır; seçiliyken bir parçasına dokunursan yalnız onu değiştirirsin.</p>
      </div>
    </div>
  );
}

function GeneralSet({ onPick }: { onPick: (t: NeonTemplate) => void }) {
  return (
    <>
      <h4 className="tpl-section">
        🎛 Hareketli
        <span className="muted small">
          Kareler kontrolcünün R, G, B çıkışlarına bağlı. Önizleme → 🎛 Kumanda → ▶ ile oynar.
        </span>
      </h4>
      <Grid list={ANIMATED_TEMPLATES} onPick={onPick} />
      <h4 className="tpl-section">Sabit</h4>
      <Grid list={TEMPLATES} onPick={onPick} />
    </>
  );
}

function ThemeSetView({ set, onPick }: { set: ThemeSet; onPick: (t: NeonTemplate) => void }) {
  const nav = useRef<HTMLElement>(null);
  const headingId = (section: string) => `set-${set.id}-${section}`;
  const jumpTo = (section: string) => {
    const heading = document.getElementById(headingId(section));
    if (!heading) return;
    // stop below the buttons, which take two rows on a phone
    heading.style.scrollMarginTop = `${nav.current?.offsetHeight ?? 0}px`;
    heading.scrollIntoView({ block: 'start' });
  };
  return (
    <>
      <p className="hint">
        {set.hint} Yalnızca eldeki beş renk var: amber, kırmızı, buz mavisi, sarı, yeşil. Her çizim tek başına eldeki metraja sığar.
      </p>
      <nav className="tpl-jump" ref={nav}>
        {set.sections.map((s) => (
          <button key={s.id} title={s.title} onClick={() => jumpTo(s.id)}>
            {s.jump}
          </button>
        ))}
      </nav>
      {set.sections.map((s) => (
        <Fragment key={s.id}>
          <h4 className="tpl-section" id={headingId(s.id)}>
            {s.title}
            {s.note && <span className="muted small">{s.note}</span>}
          </h4>
          <Grid list={s.templates} columns={s.columns} onPick={onPick} />
        </Fragment>
      ))}
    </>
  );
}
