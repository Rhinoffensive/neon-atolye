/**
 * What the ghosts of the set share: the faces and the packs to choose from. Both are parts of their
 * own, so that any ghost can change them on the canvas (`choices` of a template). A face has room for
 * strokes of a single cut unit only: the hood is 66 mm wide inside.
 */
import type { ChoiceSet, TemplatePart } from '../../templates';
import { AMBER, GREEN, ICE, RED, YELLOW, chosen, dot, fit, ink, zoom, zoomed } from '../kit';

const option = (id: string, label: string, ...parts: TemplatePart[]) => ({ id, label, parts });

function faces(k: number): ChoiceSet {
  const z = (...paths: string[]) => zoom(k)(...paths).map(fit);
  const glare = z('18.85 7.3, 19.4 8.4', '21.35 7.3, 20.8 8.4');
  return {
    id: 'yuz',
    title: 'Yüz',
    options: [
      option('kizgin', 'Kızgın gözler', ink('Gözler', RED, ...glare)),
      option('sakin', 'Sakin gözler', ink('Gözler', GREEN, ...z('19.35 7, 19.35 8.2', '20.85 7, 20.85 8.2'))),
      option('uzgun', 'Üzgün gözler', ink('Gözler', GREEN, ...z('19.4 6.9, 18.85 7.95', '20.8 6.9, 21.35 7.95'))),
      option(
        'kurukafa',
        'Kurukafa',
        ink('Gözler', RED, ...glare),
        ink('Dişler', ICE, ...z('19.1 10.75, 19.1 11.95', '20.1 10.75, 20.1 11.95', '21.1 10.75, 21.1 11.95')),
      ),
      option('alev', 'Alev', ink('Yüzdeki alev', YELLOW, ...z('20.1 6.4, 20.1 9.3'))),
      option('migfer', 'Miğfer', ink('Miğfer yarıkları', YELLOW, ...z('19.5 6.8, 20.7 6.8', '19.5 8, 20.7 8', '19.5 9.2, 20.7 9.2'))),
      option('bos', 'Boş kapüşon'),
      option('halka', 'Yuvarlak (ilk hali)', ink('Yüz', ICE, dot(zoomed(k, 20.1), zoomed(k, 8)))),
    ],
  };
}

function packs(k: number): ChoiceSet {
  const z = (...paths: string[]) => zoom(k)(...paths).map(fit);
  const pouch = [
    ink('Kese', AMBER, ...z('29.8 33.8, 28 36, 28.7 38.9, 31.2 39.8, 33.7 38.9, 34.4 36, 32.6 33.8', '29 29.8, 30.3 31.5, 32.1 31.5, 33.4 29.8')),
    ink('İp', RED, ...z('30.4 32.7, 32 32.7')),
  ];
  return {
    id: 'canta',
    title: 'Çanta',
    options: [
      option('ilk', 'İlk hali', ink('Çanta', AMBER, ...z('28.4 38.2, 27.8 33.7, 29.4 31.5, 32.5 32.5, 33 37.8, 30.6 39.5z', '29.8 35.2, 31 35.2'))),
      option('kese', 'Büzgülü kese', ...pouch),
      option('altin', 'Altın kesesi', ...pouch, ink('Altın', YELLOW, dot(zoomed(k, 31.2), zoomed(k, 36.7)))),
      option(
        'sirt',
        'Sırt çantası',
        ink('Çanta', AMBER, ...z('28 35.6, 28 39.5*, 34.8 39.5*, 34.8 35.6', '27.2 34, 28.2 30.8, 34.6 30.8, 35.6 34', '29.6 34.6, 33.2 34.6')),
        ink('Tokalar', YELLOW, ...z('30 36, 30 37.2', '32.8 36, 32.8 37.2')),
      ),
      option(
        'rulo',
        'Yatak rulolu çanta',
        ink('Çanta', AMBER, ...z('27.8 34.6, 27.8 39.5*, 34.8 39.5*, 34.8 34.6')),
        ink('Rulo', RED, ...z('27.9 30.3*, 34.7 30.3*, 34.7 33*, 27.9 33*z')),
        ink('Kayışlar', YELLOW, ...z('30 34.7, 30 36.6', '32.6 34.7, 32.6 36.6')),
      ),
      option(
        'ganimet',
        'Ganimet dolu çanta',
        ink('Çanta', AMBER, ...z('28 34, 27.6 39.5*, 34.8 39.5*, 34.4 34', '29.2 34.2, 31.2 35.6, 33.2 34.2')),
        ink('Işıltı', YELLOW, ...z('29.4 32.4, 28.6 30.8', '31.2 33, 31.2 31.2', '33 32.4, 33.8 30.8')),
      ),
      option(
        'sandik',
        'Sandık',
        ink('Sandık', AMBER, ...z('27.2 34.6, 27.8 31.9, 30 30.7, 33.6 30.7, 35.8 31.9, 36.4 34.6', '28 35.4, 28 39.5*, 35.6 39.5*, 35.6 35.4', '29.2 35, 30.4 35', '33.2 35, 34.4 35')),
        ink('Kilit', YELLOW, ...z('31.8 34.2, 31.8 36.6')),
      ),
    ],
  };
}

const drawn = new Map<number, ChoiceSet[]>();

/** Faces and packs of a ghost drawn at scale k. */
export function ghostChoices(k: number): ChoiceSet[] {
  const hit = drawn.get(k) ?? [faces(k), packs(k)];
  drawn.set(k, hit);
  return hit;
}

/** The face and the pack a ghost comes with. */
export const ghostLook = (k: number): TemplatePart[] => {
  const [face, pack] = ghostChoices(k);
  return [...chosen(pack, 'ilk'), ...chosen(face, 'kizgin')];
};
