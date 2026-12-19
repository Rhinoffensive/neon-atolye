import { useMemo, useState, type CSSProperties } from 'react';
import { useStore } from './store';
import { TEMPLATES, templateBounds, type NeonTemplate } from '../core/templates';
import { ANIMATED_TEMPLATES } from '../core/animTemplates';
import { flattenPath } from '../core/geom/svgpath';
import { boundsOf, boundsValid } from '../core/geom/vec';
import { PRESET_COLORS, defaultProfile, defaultSettings, stockOnHand, uid } from '../core/model/defaults';
import { stepSeconds } from '../core/controller';
import type { Doc, PathItem, StripProfile } from '../core/model/types';

/** Strip profile for a colour: reuse one with the same colour, else copy the first profile. */
function profileFor(d: Doc, color: string): StripProfile {
  const hit = d.profiles.find((p) => p.color.toLowerCase() === color.toLowerCase());
  if (hit) return hit;
  const base = d.profiles[0] ?? defaultProfile();
  const preset = PRESET_COLORS.find((c) => c.color.toLowerCase() === color.toLowerCase());
  const prof: StripProfile = {
    ...base,
    id: uid('prof'),
    color,
    jacketColor: preset?.jacket ?? base.jacketColor,
    name: `${preset?.name ?? 'Renk'} ${base.width} mm`,
    stockMm: stockOnHand(preset?.name),
  };
  d.profiles.push(prof);
  return prof;
}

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
  st.set({ selectedItemId: ids[0], selectedPieceId: null, tool: 'select' });
  setTimeout(() => window.dispatchEvent(new Event('neon:fit')), 250);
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
  return (
    <svg viewBox={`${x} ${y} ${w} ${h}`} className={`tpl-thumb ${a?.mode ?? ''}`} style={style}>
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
      {t.parts.map((p, i) => (
        <path
          key={i}
          className={p.channel ? `ch ch-${p.channel}` : undefined}
          d={p.d}
          fill="none"
          stroke={p.color}
          strokeWidth={7}
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#g-${t.id})`}
        />
      ))}
    </svg>
  );
}

function Card({ t, onPick }: { t: NeonTemplate; onPick: (t: NeonTemplate) => void }) {
  return (
    <button className="tpl-card" onClick={() => onPick(t)} title={t.anim?.tip}>
      <Thumb t={t} />
      <span>
        {t.emoji} {t.name}
      </span>
      {t.anim && <small className="muted">{t.anim.tip}</small>}
    </button>
  );
}

export function TemplateGallery({ onClose }: { onClose: () => void }) {
  const [fresh, setFresh] = useState(false);
  const pick = (t: NeonTemplate) => {
    insertTemplate(t, fresh);
    onClose();
  };
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <header>
          <b>Şablonlar</b>
          <span className="muted small">6 mm şerit için çizildi, hepsi planlayıcıdan hatasız geçer</span>
          <button className="icon" onClick={onClose}>
            ✕
          </button>
        </header>
        <div className="tpl-where">
          <span className="muted small">Seçtiğin şablon:</span>
          <button className={fresh ? '' : 'on'} onClick={() => setFresh(false)}>
            Projeye eklensin
          </button>
          <button className={fresh ? 'on' : ''} onClick={() => setFresh(true)}>
            Yeni proje olsun
          </button>
        </div>
        <h4 className="tpl-section">
          🎛 Hareketli
          <span className="muted small">
            Kareler kontrolcünün R, G, B çıkışlarına bağlı. Önizleme → 🎛 Kumanda → ▶ ile oynar.
          </span>
        </h4>
        <div className="tpl-grid">
          {ANIMATED_TEMPLATES.map((t) => (
            <Card key={t.id} t={t} onPick={pick} />
          ))}
        </div>
        <h4 className="tpl-section">Sabit</h4>
        <div className="tpl-grid">
          {TEMPLATES.map((t) => (
            <Card key={t.id} t={t} onPick={pick} />
          ))}
        </div>
        <p className="hint">Ekledikten sonra sol panelde "Grup genişliği" ile boyutlandır; parçalar birlikte taşınır.</p>
      </div>
    </div>
  );
}
