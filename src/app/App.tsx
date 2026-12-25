import { useEffect, lazy, Suspense } from 'react';
import { useStore, type Tool, type View } from './store';
import { deleteSelection, duplicateSelection, fitView, nudgeSelection, stepOut } from './actions';
import { Canvas } from './Canvas';
import { DesignTools, LookPicker, PlanStatus } from './DesignTools';
import { LeftPanel } from './LeftPanel';
import { RightPanel } from './RightPanel';
import { ProjectActions } from './ProjectActions';
import { TemplateGallery } from './TemplateGallery';
import { ArButton } from '../render/xr/ArView';

const Preview = lazy(() => import('../render/Preview'));

const VIEWS: { id: View; label: string }[] = [
  { id: 'design', label: 'Tasarım' },
  { id: 'plan', label: 'Plan' },
  { id: 'preview', label: 'Önizleme' },
  { id: 'build', label: 'Yapım' },
];

const TOOL_KEYS: Record<string, Tool> = { v: 'select', l: 'line', p: 'pen' };

export function App() {
  const view = useStore((s) => s.view);
  const doc = useStore((s) => s.doc);
  const gallery = useStore((s) => s.gallery);
  const past = useStore((s) => s.past.length);
  const future = useStore((s) => s.future.length);
  const panel = useStore((s) => s.panel);
  const busy = useStore((s) => s.busy);
  const { undo, redo, set, update } = useStore.getState();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('input,textarea,select')) return;
      if (useStore.getState().gallery) {
        // the gallery covers the design: its keys must not change what is behind it
        if (e.key === 'Escape') set({ gallery: null });
        return;
      }
      const mod = e.metaKey || e.ctrlKey;
      const key = e.key.toLowerCase();
      if (mod && (key === 'z' || key === 'y')) {
        e.preventDefault();
        if (key === 'y' || e.shiftKey) redo();
        else undo();
      } else if (e.key === 'Escape') stepOut();
      else if (!mod && key === 'f') fitView();
      else if (!mod && TOOL_KEYS[key]) set({ tool: TOOL_KEYS[key], view: 'design' });
      const now = useStore.getState();
      // the preview and the building steps show the sign, they do not change it
      if (!now.selectedItemId || now.view === 'preview' || now.view === 'build') return;
      if (e.key === 'Delete' || e.key === 'Backspace') deleteSelection();
      else if (mod && key === 'd') {
        e.preventDefault();
        duplicateSelection();
      } else if (e.key.startsWith('Arrow')) {
        e.preventDefault();
        const k = e.shiftKey ? 10 : 1;
        nudgeSelection(
          e.key === 'ArrowLeft' ? -k : e.key === 'ArrowRight' ? k : 0,
          e.key === 'ArrowUp' ? -k : e.key === 'ArrowDown' ? k : 0,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [undo, redo, set]);

  return (
    <div className={`app view-${view} panels-${panel}`}>
      <header className="topbar">
        <div className="brand">
          <span className="logo">◉</span> Neon Atölye
        </div>
        <input
          className="docname"
          value={doc.name}
          onChange={(e) => update((d) => void (d.name = e.target.value), 'docname')}
        />
        <nav className="tabs">
          {VIEWS.map((v) => (
            <button key={v.id} className={view === v.id ? 'on' : ''} onClick={() => set({ view: v.id })}>
              {v.label}
            </button>
          ))}
        </nav>
        <div className="actions">
          <button className="icon" title="Geri al (⌘Z)" disabled={!past} onClick={undo}>
            ↶
          </button>
          <button className="icon" title="Yinele (⇧⌘Z)" disabled={!future} onClick={redo}>
            ↷
          </button>
          <button className="icon" title="Sığdır (F)" onClick={() => fitView()}>
            ⤢
          </button>
          <span className="sep" />
          <ArButton />
          <span className="wide-only">
            <ProjectActions />
          </span>
          <span className="narrow-only">
            <button className={panel === 'left' ? 'on' : ''} title="Proje, öğeler, ölçüler" onClick={() => set({ panel: panel === 'left' ? 'none' : 'left' })}>
              ☰<span> Menü</span>
            </button>
            <button className={panel === 'right' ? 'on' : ''} title="Özet, uyarılar, parçalar" onClick={() => set({ panel: panel === 'right' ? 'none' : 'right' })}>
              ℹ<span> Özet</span>
            </button>
          </span>
        </div>
      </header>
      <LeftPanel />
      <main className="stage">
        <Canvas />
        {view === 'design' && <PlanStatus />}
        {view === 'design' && <DesignTools />}
        {view === 'preview' && (
          <Suspense fallback={<div className="overlay-msg">Önizleme yükleniyor…</div>}>
            <Preview />
            <div className="tools">
              <LookPicker />
            </div>
          </Suspense>
        )}
        {busy && <div className="overlay-msg">{busy}</div>}
      </main>
      <RightPanel />
      {panel !== 'none' && <div className="panel-backdrop" onClick={() => set({ panel: 'none' })} />}
      {gallery && <TemplateGallery start={gallery === 'start'} onClose={() => set({ gallery: null })} />}
    </div>
  );
}
