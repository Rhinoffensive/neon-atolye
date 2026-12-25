/** Exchanging a part of a drawing that is already on the canvas: another face, another pack. */
import type { Doc, Item, PathItem } from './model/types';
import type { ChoiceSet, NeonTemplate, TemplatePart } from './templates';
import { cumLengths, pointAt } from './geom/polyline';
import { flattenPath, mapPath } from './geom/svgpath';
import type { Vec } from './geom/vec';
import { profileFor, uid } from './model/defaults';
import { THEME_TEMPLATES } from './sets';

const templateOf = (group: Item[]): NeonTemplate | undefined => {
  const id = group.find((i) => i.template)?.template;
  return id ? THEME_TEMPLATES.find((t) => t.id === id) : undefined;
};
/** id of the choice an item belongs to */
export const choiceOf = (it: Item): string | undefined => it.choice?.split(':')[0];

/** What can be exchanged in a group, each with the option it shows now (null: none of them). */
export function choicesOf(items: Item[], groupId: string | undefined): { set: ChoiceSet; current: string | null }[] {
  const group = groupId ? items.filter((i) => i.groupId === groupId) : [];
  return (templateOf(group)?.choices ?? []).map((set) => ({
    set,
    current: group.find((i) => choiceOf(i) === set.id)?.choice?.split(':')[1] ?? set.options.find((o) => !o.parts.length)?.id ?? null,
  }));
}

/** Where a drawing went since it left the gallery: mirrored, scaled by k, then moved. */
interface Place {
  /** its position and rotation count on top */
  item: Item;
  flip: 1 | -1;
  k: number;
  dx: number;
  dy: number;
  /** largest distance between the two drawings after that, mm */
  miss: number;
}

/** Nine points of every line, in order. */
const samples = (d: string): Vec[] =>
  flattenPath(d).flatMap(({ pts }) => {
    const cum = cumLengths(pts);
    return Array.from({ length: 9 }, (_, i) => pointAt(pts, cum, (cum[cum.length - 1] * i) / 8));
  });

/** How the template's part has to be mirrored, scaled and moved to lie on the item (least squares). */
function placed(part: TemplatePart, item: PathItem): Place | null {
  const [from, to] = [samples(part.d), samples(item.d)];
  if (!from.length || from.length !== to.length) return null;
  const mean = (v: Vec[], of: (p: Vec) => number) => v.reduce((a, p) => a + of(p), 0) / v.length;
  const [tx, ty] = [mean(to, (p) => p.x), mean(to, (p) => p.y)];
  const tries = ([1, -1] as const).map((flip): Place => {
    const [fx, fy] = [mean(from, (p) => flip * p.x), mean(from, (p) => p.y)];
    let [up, down] = [0, 0];
    from.forEach((p, i) => {
      const [x, y] = [flip * p.x - fx, p.y - fy];
      up += x * (to[i].x - tx) + y * (to[i].y - ty);
      down += x * x + y * y;
    });
    const k = up / (down || 1);
    const [dx, dy] = [tx - k * fx, ty - k * fy];
    const miss = Math.max(...from.map((p, i) => Math.hypot(k * flip * p.x + dx - to[i].x, k * p.y + dy - to[i].y)));
    return { item, flip, k, dx, dy, miss };
  });
  return tries[0].miss <= tries[1].miss ? tries[0] : tries[1];
}

/** Place of the item that still looks most like one of the parts; null if all were redrawn. */
function placeOf(items: Item[], parts: TemplatePart[]): Place | null {
  const found = items
    .flatMap((it) => (it.kind === 'path' ? parts.map((p) => placed(p, it)) : []))
    .filter((p): p is Place => !!p && p.k > 0)
    .sort((a, b) => a.miss - b.miss)[0];
  return found && found.miss < 1.5 ? found : null;
}

/**
 * Put another option in place of the one a group shows. It lands where the old one is, as large and
 * mirrored like it; if that cannot be told (nothing there, or redrawn) the rest of the drawing decides.
 * Returns the id of an item of the group to keep selected.
 */
export function pickChoice(d: Doc, groupId: string, setId: string, optionId: string): string | null {
  const group = d.items.filter((i) => i.groupId === groupId);
  const t = templateOf(group);
  const set = t?.choices?.find((s) => s.id === setId);
  const option = set?.options.find((o) => o.id === optionId);
  if (!t || !set || !option) return null;
  const old = group.filter((i) => choiceOf(i) === setId);
  const before = set.options.find((o) => `${setId}:${o.id}` === old[0]?.choice);
  const at: Place =
    placeOf(old, before?.parts ?? []) ??
    placeOf(group.filter((i) => !i.choice), t.parts.filter((p) => !p.choice)) ?? { item: old[0] ?? group[0], flip: 1, k: 1, dx: 0, dy: 0, miss: 0 };
  const to = (p: Vec): Vec => ({ x: at.k * at.flip * p.x + at.dx, y: at.k * p.y + at.dy });
  const asDrawn = at.flip === 1 && Math.abs(at.k - 1) < 1e-4 && Math.hypot(at.dx, at.dy) < 0.01;
  const fresh = option.parts.map(
    (part): PathItem => ({
      id: uid('path'),
      kind: 'path',
      name: `${t.name} · ${part.name}`,
      profileId: profileFor(d, part.color).id,
      x: at.item.x,
      y: at.item.y,
      rotation: at.item.rotation,
      d: asDrawn ? part.d : mapPath(part.d, to),
      groupId,
      template: t.id,
      choice: `${setId}:${optionId}`,
      ...(part.channel ? { channel: part.channel } : {}),
    }),
  );
  const gone = new Set(old.map((i) => i.id));
  const index = old.length ? d.items.findIndex((i) => gone.has(i.id)) : d.items.findLastIndex((i) => i.groupId === groupId) + 1;
  d.items.splice(index, 0, ...fresh);
  d.items = d.items.filter((i) => !gone.has(i.id));
  return fresh[0]?.id ?? d.items.find((i) => i.groupId === groupId)?.id ?? null;
}
