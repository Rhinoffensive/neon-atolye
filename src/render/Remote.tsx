import { useEffect, useRef, useState } from 'react';
import { useStore } from '../app/store';
import {
  CHANNELS,
  CONTROLLER,
  LEVELS,
  SPEEDS,
  channelAmps,
  channelForColor,
  modeLabel,
  outputs,
  type Channel,
  type Ctrl,
  type Key,
} from '../core/controller';
import type { Item } from '../core/model/types';
import { ANIMATED_TEMPLATES } from '../core/animTemplates';
import { THEME_TEMPLATES } from '../core/sets';

const PLAYABLE = [...ANIMATED_TEMPLATES, ...THEME_TEMPLATES.filter((t) => t.anim)];

/** The keys as they sit on the remote, row by row. */
const KEYS: { k: Key; label: string; cls?: string; bg?: string }[] = [
  { k: 'red', label: 'RED', bg: '#e5343d' },
  { k: 'green', label: 'GREEN', bg: '#37c45a' },
  { k: 'blue', label: 'BLUE', bg: '#3a5fe0' },
  { k: 'power', label: '⏻', cls: 'power' },
  { k: 'yellow', label: 'YELLOW', bg: '#f0c419' },
  { k: 'purple', label: 'PURPLE', bg: '#d2337c' },
  { k: 'cyan', label: 'CYAN', bg: '#1ba2e0' },
  { k: 'white', label: 'WHITE' },
  { k: 'jump3', label: 'JUMP3' },
  { k: 'jump7', label: 'JUMP7' },
  { k: 'bs+', label: 'B/S +' },
  { k: 'bs-', label: 'B/S −' },
  { k: 'fade3', label: 'FADE3' },
  { k: 'fade7', label: 'FADE7' },
  { k: 'flash', label: 'FLASH' },
  { k: 'auto', label: 'AUTO' },
  { k: 'r+', label: '▲', cls: 'arrow r' },
  { k: 'g+', label: '▲', cls: 'arrow g' },
  { k: 'b+', label: '▲', cls: 'arrow b' },
  { k: 'diy1', label: '1', cls: 'num' },
  { k: 'r-', label: '▼', cls: 'arrow r' },
  { k: 'g-', label: '▼', cls: 'arrow g' },
  { k: 'b-', label: '▼', cls: 'arrow b' },
  { k: 'diy2', label: '2', cls: 'num' },
  { k: 'diy6', label: '6', cls: 'num' },
  { k: 'diy5', label: '5', cls: 'num' },
  { k: 'diy4', label: '4', cls: 'num' },
  { k: 'diy3', label: '3', cls: 'num' },
];

const amps = (a: number) => `${a.toLocaleString('tr-TR', { maximumFractionDigits: 1, minimumFractionDigits: 1 })} A`;
const itemName = (it: Item) => (it.kind === 'text' ? it.text.split('\n')[0] || 'Yazı' : it.name || 'Çizim');

export function Remote({
  ctrl,
  onKey,
  onPlay,
}: {
  ctrl: Ctrl;
  onKey: (k: Key) => void;
  onPlay: (mode: 'jump3' | 'fade3', speed: number) => void;
}) {
  const doc = useStore((s) => s.doc);
  const plan = useStore((s) => s.plan);
  const update = useStore((s) => s.update);
  const [open, setOpen] = useState(true);
  const ctrlRef = useRef(ctrl);
  ctrlRef.current = ctrl;
  const modeRef = useRef<HTMLSpanElement>(null);
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);

  // live display: pattern name and output bars follow the controller clock
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const now = performance.now() / 1000;
      const out = outputs(ctrlRef.current, now);
      out.forEach((v, i) => {
        const el = barRefs.current[i];
        if (el) el.style.width = `${Math.round(v * 100)}%`;
      });
      if (modeRef.current) modeRef.current.textContent = modeLabel(ctrlRef.current, now);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const channelOf = new Map(doc.items.map((i) => [i.id, i.channel]));
  const profiles = new Map(doc.profiles.map((p) => [p.id, p]));
  const load = plan
    ? channelAmps(plan.pieces, (id) => channelOf.get(id), (id) => profiles.get(id) ?? doc.profiles[0])
    : null;
  const wired = doc.items.some((i) => i.channel);
  // animated gallery templates in the design: one button plays each the way it is meant to run
  const shows = PLAYABLE.filter((t) => doc.items.some((i) => i.template === t.id));
  const over = !!load && CHANNELS.some((c) => load[c] > CONTROLLER.ampsPerChannel);
  // the wiring list starts open only while nothing is wired yet
  const [wiringOpen, setWiringOpen] = useState(!wired);
  const setChannel = (id: string, ch: Channel | undefined) =>
    update((d) => {
      const it = d.items.find((i) => i.id === id);
      if (it) it.channel = ch;
    });
  const byColor = () =>
    update((d) => {
      for (const it of d.items) {
        const p = d.profiles.find((x) => x.id === it.profileId) ?? d.profiles[0];
        it.channel = channelForColor(p.color);
      }
    });

  return (
    <div className={`remote ${open ? '' : 'collapsed'}`}>
      <header>
        <b>{CONTROLLER.name} kumanda</b>
        <button className="icon" title={open ? 'Kumandayı küçült' : 'Kumandayı aç'} onClick={() => setOpen(!open)}>
          {open ? '▾' : '▴'}
        </button>
      </header>
      {open && (
        <>
          <div className="remote-display">
            <span ref={modeRef} className="remote-mode" />
            {CHANNELS.map((c, i) => (
              <div key={c} className="remote-bar">
                <span>{c}</span>
                <div>
                  <div ref={(el) => void (barRefs.current[i] = el)} className={`fill ${c}`} />
                </div>
              </div>
            ))}
            <small>
              parlaklık {ctrl.bright}/{LEVELS} · hız {ctrl.speed}/{SPEEDS}
            </small>
          </div>
          {shows.length > 0 && (
            <div className="remote-play">
              {shows.map(({ id, emoji, name, anim }) => (
                <button key={id} onClick={() => onPlay(anim!.mode, anim!.speed)} title={anim!.tip}>
                  <span>
                    ▶ {emoji} {name}
                  </span>
                  <small>
                    {anim!.mode.toUpperCase()} · hız {anim!.speed}
                  </small>
                </button>
              ))}
            </div>
          )}
          <div className="remote-keys">
            {KEYS.map(({ k, label, cls, bg }) => (
              <button
                key={k}
                className={`rk ${cls ?? ''} ${bg ? 'col' : ''} ${k === 'power' && ctrl.on ? 'lit' : ''}`}
                style={bg ? { background: bg } : undefined}
                onClick={() => onKey(k)}
                title={k === 'bs+' || k === 'bs-' ? 'Sabit renkte parlaklık, efektte hız' : undefined}
              >
                {label}
              </button>
            ))}
          </div>
          <details className="remote-wiring" open={wiringOpen} onToggle={(e) => setWiringOpen(e.currentTarget.open)}>
            <summary>
              Bağlantı
              {load && (
                <span className={over ? 'err' : ''}>
                  {' '}
                  · {CHANNELS.map((c) => `${c} ${amps(load[c])}`).join(' · ')}
                </span>
              )}
            </summary>
            {doc.items.map((it) => (
              <label key={it.id}>
                <span>{itemName(it)}</span>
                <select
                  value={it.channel ?? ''}
                  onChange={(e) => setChannel(it.id, (e.target.value || undefined) as Channel | undefined)}
                >
                  {CHANNELS.map((c) => (
                    <option key={c} value={c}>
                      {c} çıkışı
                    </option>
                  ))}
                  <option value="">Doğrudan</option>
                </select>
              </label>
            ))}
            {!wired && <p className="hint err">Hiçbir parça kontrolcüye bağlı değil; kumanda bir şey değiştirmez.</p>}
            <button onClick={byColor}>Renge göre bağla</button>
            {load && (
              <p className={`hint ${over ? 'err' : ''}`}>
                Yük: {CHANNELS.map((c) => `${c} ${amps(load[c])}`).join(' · ')}
                {load.direct > 0 ? ` · doğrudan ${amps(load.direct)}` : ''} (sınır {CONTROLLER.ampsPerChannel} A / çıkış)
              </p>
            )}
            <p className="hint">Her parçanın + ucu V+'ya, − ucu bağlı olduğu çıkışa (R, G ya da B).</p>
          </details>
        </>
      )}
    </div>
  );
}
