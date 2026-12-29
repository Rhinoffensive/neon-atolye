/**
 * Birds that move on the RGB controller. The moving part is drawn three times, once per output: JUMP3
 * lights the positions one after the other while the rest of the bird stays lit. Two positions never
 * touch, so tails, wings and necks turn around a point their lines stop short of.
 */
import type { Channel } from '../../model/types';
import type { NeonTemplate, TemplatePart } from '../../templates';
import { AMBER, GREEN, ICE, RED, YELLOW, both, ink, shift } from '../kit';
import { around, mirrored, pens, strokes } from './levels';

const on = (channel: Channel, ...parts: TemplatePart[]): TemplatePart[] => parts.map((p) => ({ ...p, channel }));
const moving = (id: string, name: string, emoji: string, speed: number, tip: string, parts: TemplatePart[]): NeonTemplate => ({
  id: `kus-${id}`,
  name,
  emoji,
  parts,
  anim: { mode: 'jump3', speed, tip },
});

/** The magpie flicks its tail. */
function magpie(): TemplatePart[] {
  const { z, ring } = pens(15, 29, 0.98);
  const at = around(17, 25);
  const tail = (a: number) => [
    ink('Kuyruk', GREEN, ...z(`${at(a - 5.5, 8)}, ${at(a - 5.5, 26)}`, `${at(a + 5.5, 8)}, ${at(a + 5.5, 26)}`)),
    ink('Kuyruk ucu', ICE, ...z(`${at(a, 14)}, ${at(a, 31)}`)),
  ];
  return [
    ink('Sırt', ICE, ...z('40.4 12.3, 38.2 11, 36.4 10.4, 34.8 9.2, 32.4 9, 30.2 10.6, 27.6 13.6, 23.6 15.7, 19.8 18.8, 15.8 23.2')),
    ink('Göğüs', ICE, ...z('37.8 13, 36 14, 35.2 16.8, 34.6 20.4, 33 24, 29.6 27.2, 24.6 29.6')),
    ink('Göz', ICE, ...z('32.8 11.6, 35 11.8')),
    ink('Omuz', ICE, ...z('31.2 16.2, 27.8 16, 24.2 17.4, 21.6 20.2')),
    ink('Karın', ICE, ...z('32.4 17.8, 31.4 21.4, 28.2 24.6, 22.8 27.4')),
    ink('Kanat', GREEN, ...z('28.6 20, 25.6 22.4, 19 25.2')),
    ink('Bacaklar', ICE, ...z('21.4 31.6, 21.6 34.4', '26 31, 26.8 35')),
    ink('Altın yüzük', YELLOW, ring(40.6, 15.2, 270)),
    ink('Dal', AMBER, ...z('16.6 35.6, 24 36.8, 31 38.6, 40.4 37')),
    ink('Yapraklar', GREEN, ...z('34 36.2, 36.6 33.4', '35 40.2, 38.6 41.6')),
    ...on('R', ...tail(116)),
    ...on('G', ...tail(141)),
    ...on('B', ...tail(166)),
  ];
}

/** A swallow from below: forked tail, sickle wings that beat. */
function swallow(): TemplatePart[] {
  const { z } = pens(22, 22, 0.72);
  const wing = (lead: string, trail: string) => ink('Kanat', ICE, ...both(...z(lead, trail)));
  return [
    ink('Baş', ICE, ...z('18.2 12.4, 18 8.4, 19.4 5.2, 22 4, 24.6 5.2, 26 8.4, 25.8 12.4')),
    ink('Gaga', AMBER, ...z('22 -1, 22 1.2')),
    ink('Kızıl gerdan', RED, ...z('22 9, 22 11')),
    ink('Karın', AMBER, ...both(...z('25.8 15.8, 26.2 21, 25.4 27.4, 23.9 33.6'))),
    ink('Çatal kuyruk', ICE, ...both(...z('24.8 37.4, 26.8 43.6, 32 54.4'))),
    ...on('R', wing('29.4 11.6, 33.6 4.6, 41 -2, 52 -6.6', '31.4 15, 36.2 8.4, 42 3.4')),
    ...on('G', wing('30 18.2, 38 13.8, 47 12.8, 58 15.6', '30.4 21.8, 37 19, 43.4 17.8')),
    ...on('B', wing('29.8 25, 38 25.2, 45.6 29.6, 52 38.2', '29.4 28.8, 34.8 29.4, 39.6 32.6')),
  ];
}

/** From the reed into the water and back. */
function kingfisher(): TemplatePart[] {
  const { z } = pens(36, 27, 0.98);
  const perched = (...paths: string[]) => paths.map((p) => shift(mirrored(p, 41), -6.4, 1, 0.5));
  const diving = (...paths: string[]) => paths.map((p) => shift(p, 47, 37, 1, -34));
  const splash = around(56, 45);
  return [
    ink('Dal', AMBER, ...z('-2 23.4, 6 22, 15 22.4, 25 20.4')),
    ink('Sazlar', GREEN, ...z('1.4 45, 0.6 36, 2 27', '6 45, 6.4 37, 4.6 29')),
    ink('Su', ICE, ...z('4 49, 11 48, 18 49, 25 48, 32 49', '66 49, 72 48, 78 49')),
    ink('Balık', YELLOW, ...z('60 53.6, 56.6 51.8, 53 52, 50 54.4, 53 56.6, 56.6 56.8, 60 55', '63.6 51.6, 61.6 54.3*, 63.8 57')),
    ...on(
      'R',
      ink('Tünemiş', ICE, ...z(...perched('23.2 13.6, 23.2 10.2, 25.2 7, 28.6 5.4, 32.4 6, 35.8 8.4, 39 11.4, 44 13.4, 50 17, 55.4 22, 60 27, 65 32.6', '22.6 16.4, 17.4 25.8', '37 18, 44 22.4, 52 25.4'))),
      ink('Tünemiş göğüs', AMBER, ...z(...perched('29 17.4, 31.4 20, 33 23.6, 37 27.4, 42 30, 47 31, 55 31'))),
    ),
    ...on(
      'G',
      ink('Dalış', ICE, ...z(...diving('0 0, 0 -5', '2 -7.6, 4 -11, 4 -15.4, 2.4 -21, 1.6 -26', '7 -13, 8.6 -19, 7.4 -25.4', '-6 -14, -7.4 -19.4, -6.4 -25'))),
      ink('Dalış göğüs', AMBER, ...z(...diving('-2 -8, -3.2 -11.4, -3 -15.6, -1.4 -21'))),
    ),
    ...on('B', ink('Sıçrayan su', ICE, ...z(...[200, 232, 270, 308, 340].map((a) => `${splash(a, 4)}, ${splash(a, a === 270 ? 14 : 10.6)}`), '40 49, 45 48, 50 48.6', '57 48.4, 62 48.8'))),
  ];
}

/** Lak lak: the stork throws its head back and clatters its bill. */
function stork(): TemplatePart[] {
  const { z } = pens(20, 23, 0.73);
  return [
    ink('Sırt', ICE, ...z('32 21.6, 35.6 24.4, 38.8 28.4, 41 32.8, 42.8 39')),
    ink('Göğüs', ICE, ...z('11.8 20, 12.6 25, 15.6 30, 20 33.8, 25 36, 31 37, 37.6 39.6')),
    ink('Kanat', ICE, ...z('20.6 24.4, 25 28.4, 31 31.4, 38.4 34.6', '27.4 25, 32.4 27.4, 37.4 30')),
    ink('Bacaklar', RED, ...z('24.8 38, 25.4 44, 25 50', '29.2 38.8, 30.4 44.4, 30.6 50')),
    ink('Yuva', AMBER, ...z('11.6 51.4, 18 53.2, 27 54, 36 53.2, 43.6 51', '14.6 55, 22 56.8, 32 56.8, 40.4 54.8')),
    ...on(
      'R',
      ink('Boyun, önde', ICE, ...z('12.4 16.4, 9.4 12, 7 8, 7.6 4.2, 11 2.6, 14 4.6, 14.2 8.6, 16.4 14.6')),
      ink('Gaga, önde', RED, ...z('5 6, -5 11.4', '5.4 9.6, -2.6 15')),
    ),
    ...on(
      'G',
      ink('Boyun, dik', ICE, ...z('19.6 14.4, 17.8 9, 17.2 3, 18.4 -1, 21.4 -2.2, 24 0.2, 23.8 4.4, 22.8 9.4, 23 15.4')),
      ink('Gaga, dik', RED, ...z('17.4 -3.6, 11.4 -12', '20.2 -5, 17.6 -14.4')),
    ),
    ...on(
      'B',
      ink('Boyun, arkada', ICE, ...z('26 16, 26.6 9.6, 28.8 4, 32 1.6, 35.4 2.8, 36.2 6.4, 33.6 10, 30.4 13.4, 29.4 17.6')),
      ink('Gaga, arkada', RED, ...z('32.4 -1.4, 33.4 -11.4', '36 -0.2, 41 -9')),
    ),
  ];
}

/** The fantail opens its fan. */
function fantail(): TemplatePart[] {
  const { z } = pens(34, 31, 0.98);
  const at = around(33.6, 41);
  const fan = (r0: number, r1: number, ...as: number[]) => as.map((a) => `${at(a, r0)}, ${at(a, r1)}`);
  return [
    ink('Sırt', AMBER, ...z('14.6 44, 17 42.2, 18.4 40, 21 38.8, 23.6 39.8, 26.6 40.2, 29 38.4, 29.4 34.6')),
    ink('Göğüs', AMBER, ...z('17 45.8, 20 47.6, 24.4 48.6, 30 48, 35 45, 37.6 40.6, 38 35')),
    ink('Kaş', ICE, ...z('18.8 42.8, 20.8 42.2')),
    ink('Kanat', AMBER, ...z('23.6 44, 28.4 44.2, 33 41.8')),
    ink('Bacaklar', ICE, ...z('25.6 51, 26 53', '30.4 50.6, 31 52.8')),
    ink('Dal', GREEN, ...z('6 55.6, 16 54.8, 28 55.2, 40 57, 50 56')),
    ...on('R', ink('Kapalı yelpaze', AMBER, ...z(...fan(9.4, 32, 262, 270, 278)))),
    ...on('G', ink('Yarım yelpaze', ICE, ...z(...fan(14, 29.4, 242, 254, 266, 274, 286, 298)))),
    ...on('B', ink('Açık yelpaze', ICE, ...z(...fan(14, 29.4, 222, 234, 246, 258, 282, 294, 306, 318)))),
  ];
}

/** The kiwi walks its bill down to the ground. */
function kiwi(): TemplatePart[] {
  const { z } = pens(38, 38, 0.86);
  return [
    ink('Gövde', AMBER, ...z('40 19.4, 36.6 18.8, 33.6 17.6, 29 15.8, 23.6 15.6, 17 17.4, 11.4 21, 7.6 26.2, 5.6 32.2, 6 37.6, 8.6 41.6, 13.6 43.8, 20 43.8, 27.4 42.4, 34 40')),
    ink('Tüyler', AMBER, ...z(...strokes(-3.4, 5.6, '15.4 21.6', '22 20', '28.6 20.4', '35 23.2'), ...strokes(-2.8, 5.8, '11.8 31', '18.4 30.2', '25 30.2', '31.6 31.4'))),
    ink('Bacaklar', YELLOW, ...z('19.4 46.4, 18.4 51.6, 19.8 57.6*, 28.4 58.6', '29 45, 30.4 50.4, 32.4 55*, 41 55.8')),
    ink('Yer', GREEN, ...z('6 63, 16 62.2, 26 63, 36 62, 46 62.8')),
    ...on('R', ink('Baş, yukarıda', AMBER, ...z('44 19.6, 49.4 19.2, 54.4 21, 57 25')), ink('Gaga, yukarıda', ICE, ...z('59.4 27.4, 65 32.6, 70 39.4'))),
    ...on('G', ink('Baş, ortada', AMBER, ...z('43 25, 48 26.6, 51.6 30.4, 52.8 35')), ink('Gaga, ortada', ICE, ...z('54.2 38, 57.4 44.4, 59.4 52'))),
    ...on('B', ink('Baş, yerde', AMBER, ...z('40.6 31, 44.6 34, 46.4 38.4, 46.2 43')), ink('Gaga, yerde', ICE, ...z('46.4 46.4, 47 53, 46.6 59.4'))),
  ];
}

/** The little owl blinks. */
function ruru(): TemplatePart[] {
  const { z, circle } = pens(22, 32, 0.92);
  const lid = (cx: number) => z(`${cx - 2.6} ${16.4 + 3.2}, ${cx} ${16.4 + 4.4}, ${cx + 2.6} ${16.4 + 3.2}`);
  return [
    ink('Gövde', AMBER, ...z('13.6 47, 9.6 41, 7.6 34, 8 27, 9.6 21.4, 9 14.6, 12 8.6, 17 5.6, 22 5, 27 5.6, 32 8.6, 35 14.6, 34.4 21.4, 36 27, 36.4 34, 34.4 41, 30.4 47')),
    ink('Kaşlar', ICE, ...both(...z('13 9.6, 18 10, 21 13.6, 21 19'))),
    ink('Kanatlar', AMBER, ...both(...z('12 27, 11.6 34, 14.6 41'))),
    ink('Göğüs benekleri', ICE, ...both(...z(...strokes(0, 3, '18.6 28.6', '16.6 34', '18.8 39.4'))), ...z(...strokes(0, 3, '22 34'))),
    ink('Dal', GREEN, ...z('2 50.6, 12 51.4, 22 50.8, 32 51.4, 42 50')),
    ink('Kuyruk', AMBER, ...z('18 54.4, 18.4 61.4*, 25.6 61.4*, 26 54.4')),
    ...on('R', ink('Gözler açık', YELLOW, circle(15.6, 16.4, 2.9), circle(28.4, 16.4, 2.9))),
    ...on('G', ink('Gözler kısık', YELLOW, circle(15.6, 16.4, 1.3), circle(28.4, 16.4, 1.3))),
    ...on('B', ink('Gözler kapalı', YELLOW, ...lid(15.6), ...lid(28.4))),
  ];
}

export const MOVING_ANATOLIA: NeonTemplate[] = [
  moving('saksagan-kuyruk', 'Kuyruk sallayan saksağan', '🐦', 5, 'Uzun kuyruğunu indirir kaldırır, yüzüğü bırakmaz', magpie()),
  moving('leylek-laklak', 'Lak lak leylek', '🐦', 5, 'Başını arkaya atıp gagasını takırdatır', stork()),
  moving('kirlangic-ucus', 'Uçan kırlangıç', '🐦', 7, 'Kanat çırpar', swallow()),
  moving('yalicapkini-dalis', 'Dalan yalıçapkını', '🐦', 4, 'Daldan süzülür, balığın üstüne dalar', kingfisher()),
];
export const MOVING_NEW_ZEALAND: NeonTemplate[] = [
  moving('piwakawaka-yelpaze', 'Yelpaze açan pīwakawaka', '🐦', 5, 'Kuyruğu açılır, kapanır', fantail()),
  moving('kivi-yem', 'Yem arayan kivi', '🐦', 4, 'Gagasını toprağa indirir, kaldırır', kiwi()),
  moving('ruru-goz', 'Göz kırpan ruru', '🦉', 5, 'Gözlerini kısar, kapar, açar', ruru()),
];
