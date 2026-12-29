/** What buttons and keys do, wherever they are. */
import { useStore, editSelection } from './store';
import { arcOf, copyItems, flipItems, membersOf, moveItems, pull, redraw, scaleItems, smoothLine, strokesOf } from '../core/edit';
import { boundsOf, boundsValid, type Bounds } from '../core/geom/vec';
import { defaultText, newDoc, profileFor } from '../core/model/defaults';
import type { DesignStroke, Doc, Item } from '../core/model/types';

export const fitView = (delay = 0): void => void setTimeout(() => window.dispatchEvent(new Event('neon:fit')), delay);

/** Fit the view once the lines of the change that was just made are there. */
export function fitChange(): void {
  const stop = useStore.subscribe((now, before) => {
    if (now.strokes === before.strokes) return;
    stop();
    fitView();
  });
}

// ---------------------------------------------------------------- what is selected

export function selected(): { items: Item[]; strokes: DesignStroke[]; bounds: Bounds | null } {
  const s = useStore.getState();
  const sel = { itemId: s.selectedItemId, scope: s.scope, line: s.line };
  const strokes = strokesOf(s.strokes, s.doc.items, sel);
  const b = boundsOf(strokes.map((x) => x.pts));
  return { items: membersOf(s.doc.items, sel), strokes, bounds: boundsValid(b) ? b : null };
}
const centre = (b: Bounds) => ({ x: (b.minX + b.maxX) / 2, y: (b.minY + b.maxY) / 2 });

export function deleteSelection(): void {
  const s = useStore.getState();
  const group = s.scope === 'group' ? undefined : s.doc.items.find((i) => i.id === s.selectedItemId)?.groupId;
  editSelection((items, d) => {
    const gone = new Set(items.map((i) => i.id));
    d.items = d.items.filter((i) => !gone.has(i.id));
  });
  // the rest of the drawing stays at hand
  s.select(useStore.getState().doc.items.find((i) => group && i.groupId === group)?.id ?? null);
}

export function duplicateSelection(): void {
  const { scope, select, view } = useStore.getState();
  let copy: string | null = null;
  editSelection((items, d) => void (copy = copyItems(d, items, 20, 20)));
  select(copy, scope === 'group' ? 'group' : 'part');
  if (view === 'preview') useStore.getState().set({ view: 'design' });
}

export const nudgeSelection = (dx: number, dy: number): void => editSelection((items) => moveItems(items, dx, dy), 'nudge');

export function scaleSelection(k: number): void {
  const { bounds } = selected();
  if (bounds) editSelection((items) => scaleItems(items, k, centre(bounds)), 'scale');
}

export function flipSelection(): void {
  const { bounds } = selected();
  if (bounds) editSelection((items) => flipItems(items, centre(bounds).x));
}

/** Colour of the selected item (not of the other colours of its part). */
export function paintSelection(color: string): void {
  const { selectedItemId } = useStore.getState();
  editSelection((items, d) => {
    const profile = profileFor(d, color);
    for (const it of items.length > 1 ? items.filter((i) => i.id === selectedItemId) : items) {
      it.profileId = profile.id;
      delete it.channel;
    }
  });
}

/** The selected line as a straight one, or without its tremble. */
export function straightenSelection(): void {
  const { strokes } = selected();
  const st = strokes[0];
  if (strokes.length !== 1 || st.closed) return;
  editSelection(([it], d) => {
    const strip = d.profiles.find((p) => p.id === it.profileId) ?? d.profiles[0];
    const line = pull(st.pts[0], st.pts[st.pts.length - 1], 0, strip, d.settings.freeEndMode);
    if (it.kind === 'path') redraw(it, [line.a, line.b], false);
  });
}
export function smoothSelection(): void {
  const { strokes } = selected();
  const st = strokes[0];
  if (strokes.length !== 1 || (!st.closed && arcOf(st.pts))) return;
  editSelection(([it], d) => {
    const strip = d.profiles.find((p) => p.id === it.profileId) ?? d.profiles[0];
    if (it.kind === 'path') redraw(it, smoothLine(st.closed ? st.pts.slice(0, -1) : st.pts, st.closed, 14, strip, d.settings.freeEndMode), st.closed);
  });
}

/** Esc: first an open panel, then the tool, then one step out of the drawing. */
export function stepOut(): void {
  const s = useStore.getState();
  if (s.panel !== 'none') return s.set({ panel: 'none' });
  if (s.tool !== 'select') return s.set({ tool: 'select' });
  const it = s.doc.items.find((i) => i.id === s.selectedItemId);
  const inGroup = !!it?.groupId && s.doc.items.filter((i) => i.groupId === it.groupId).length > 1;
  if (s.scope === 'line' && it) s.select(it.id, 'part');
  else if (s.scope === 'part' && it && inGroup) s.select(it.id, 'group');
  else {
    s.select(null);
    s.set({ selectedPieceId: null });
  }
}

export function addText(): void {
  const s = useStore.getState();
  const b = boundsOf(s.strokes.map((x) => x.pts));
  const t = defaultText(s.doc.profiles[0].id, {
    text: 'Yazı',
    fontId: 'EMSReadability',
    x: boundsValid(b) ? b.minX : 0,
    y: boundsValid(b) ? b.maxY + 160 : 0,
  });
  s.update((d) => void d.items.push(t));
  s.select(t.id, 'part');
  s.set({ view: 'design', tool: 'select', panel: 'none' });
  fitView(350);
}

// ---------------------------------------------------------------- the project

function download(name: string, data: BlobPart, type: string) {
  const url = URL.createObjectURL(new Blob([data], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

const slug = (s: string): string =>
  s
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'tabela';

export async function exportPdf(): Promise<void> {
  const { plan, doc } = useStore.getState();
  if (!plan) return;
  useStore.setState({ busy: 'PDF hazırlanıyor…' });
  try {
    const { buildTemplatePdf } = await import('../core/export/pdf');
    const { loadPdfFonts } = await import('./pdfFonts');
    download(`${slug(doc.name)}-sablon.pdf`, buildTemplatePdf(doc, plan, await loadPdfFonts()) as BlobPart, 'application/pdf');
  } catch (e) {
    console.error(e);
    alert('PDF oluşturulamadı: ' + e);
  } finally {
    useStore.setState({ busy: null });
  }
}

export async function exportSvg(): Promise<void> {
  const { plan, doc } = useStore.getState();
  if (!plan) return;
  const { planToSvg } = await import('../core/export/svg');
  download(`${slug(doc.name)}-plan.svg`, planToSvg(doc, plan), 'image/svg+xml');
}

export function saveProject(): void {
  const { doc } = useStore.getState();
  download(`${slug(doc.name)}.neon.json`, JSON.stringify(doc, null, 1), 'application/json');
}

export async function openProject(f: File): Promise<void> {
  try {
    const d = JSON.parse(await f.text()) as Doc;
    if (d.version !== 1 || !Array.isArray(d.items)) throw new Error('format');
    useStore.getState().replaceDoc(d);
    fitView(300);
  } catch {
    alert('Bu dosya bir Neon Atölye projesi değil.');
  }
}

export function newProject(): void {
  if (!confirm('Yeni proje açılsın mı? (Mevcut proje geri al ile geri gelir.)')) return;
  useStore.getState().replaceDoc(newDoc());
  fitView(300);
}
