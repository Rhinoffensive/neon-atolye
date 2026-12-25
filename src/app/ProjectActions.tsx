import { useRef } from 'react';
import { exportPdf, exportSvg, newProject, openProject, saveProject } from './actions';

/** Export, save, open, new: in the top bar, or with their names in the menu of a narrow window. */
export function ProjectActions({ labels = false }: { labels?: boolean }) {
  const openRef = useRef<HTMLInputElement>(null);
  const text = (icon: string, label: string) => (labels ? `${icon} ${label}` : icon);
  return (
    <>
      <button onClick={exportPdf} title="1:1 şablon + yapım föyü">
        ⬇ PDF
      </button>
      <button onClick={exportSvg} title="Plan SVG (lazer/çizim programı için)">
        ⬇ SVG
      </button>
      <button onClick={saveProject} title="Projeyi kaydet">
        {text('💾', 'Kaydet')}
      </button>
      <button onClick={() => openRef.current?.click()} title="Proje aç">
        {text('📂', 'Aç')}
      </button>
      <button onClick={newProject} title="Yeni proje">
        {text('＋', 'Yeni')}
      </button>
      <input
        ref={openRef}
        type="file"
        accept=".json,application/json"
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          e.target.value = '';
          if (f) openProject(f);
        }}
      />
    </>
  );
}
