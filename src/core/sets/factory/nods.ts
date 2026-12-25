/**
 * What a Factorio player recognises at once: the motto, the ratio of a steam plant, belts that turned
 * into dinner. Own drawings of situations, no art of the game.
 */
import type { NeonTemplate, TemplatePart } from '../../templates';
import { AMBER, GREEN, ICE, RED, YELLOW, both, circ, dot, ink, maker, shift } from '../kit';
import { lettersAt, word } from '../letters';

/** The motto over three plants, each larger than the last. */
const mustGrow = (): TemplatePart[] => [
  ink('Factory', AMBER, ...word('FACTORY', 25, -5.6, 2.2, 1.25)),
  ink('Must grow', RED, ...word('MUST GROW', 25, 7.6, 1.5, 1)),
  ink('Atölye', ICE, '-3 44*, -3 38.6*, 6.6 33.6!, 6.6 44*z'),
  ink('Fabrika binası', ICE, '10 44*, 10 35*, 16.6 30!, 16.6 35*, 23.2 30!, 23.2 44*z'),
  ink('Dev tesis', ICE, '26.6 44*, 26.6 30.4*, 32.8 25!, 32.8 30.4*, 39 25!, 39 30.4*, 45.2 25!, 45.2 44*z'),
  ink('Pencereler', YELLOW, '13.6 39.8, 19.6 39.8', '30 35.6, 41.8 35.6', '30 39.8, 41.8 39.8'),
  ink('Dumanlar', ICE, '3 30, 1.6 26.8, 4 23.8', '11.6 28.4, 10.2 25.2, 12.6 22.2'),
  ink('Büyüme oku', GREEN, '51 44, 51 25.6', '47.2 26.4, 51 21.8*, 54.8 26.4'),
];

/** One pump, twenty boilers, forty engines. */
function steamRatio(): TemplatePart[] {
  const n = lettersAt('1:20:40', 22, 27.4, 2.3, 1.5);
  return [
    ink('Pompa', ICE, circ(-3, 11, 5), '-10.4 20.4, -7 18.6, -3.6 20.4, -0.2 18.6, 3.2 20.4'),
    ink('Pompa çarkı', ICE, dot(-3, 11)),
    ink('Kazan', RED, '23.6 14.6*, 8 14.6*, 8 5*, 23.6 5*z', '11.4 9.8, 20.2 9.8'),
    ink('Kazan ateşi', AMBER, ...[11, 15.8, 20.6].map((x) => shift('-1.6 21.4, -1.6 19, 0 16.6!, 1.6 19, 1.6 21.4', x, 0))),
    ink('Buhar', ICE, '12.6 1.6, 11.2 -1.4, 13.6 -4.4', '19 1.6, 17.6 -1.4, 20 -4.4'),
    ink('Volan', YELLOW, circ(47, 11, 7), dot(47, 11)),
    ink('Silindir', AMBER, '35.4 14.6*, 29 14.6*, 29 7.4*, 35.4 7.4*z', '37.4 11, 44.4 11'),
    ink('Borular', GREEN, '24.6 2, 24.6 -1.4*, 32.2 -1.4*, 32.2 5'),
    ink('Bir', ICE, ...n[0]),
    ink('İki noktalar', GREEN, ...n[1], ...n[4]),
    ink('Yirmi', RED, ...n[2], ...n[3]),
    ink('Kırk', YELLOW, ...n[5], ...n[6]),
    ink('Toprak', AMBER, '-9 42.6, 53 42.6'),
  ];
}

/** Every first factory, served hot: a belt for noodles, nuts for meatballs. */
function beltSpaghetti(): TemplatePart[] {
  // the belt winds through three rows, 6.6 wide
  const edge = (a: number, b: number) =>
    `13 ${12 - a}, 32 ${12 - a}, ${36.6 + a * 0.9} ${14 - a * 0.7}, ${37.4 + a} 17.5, ${36.6 + a * 0.9} ${21 + a * 0.7}, 32 ${23 + a}, 12 ${23 + a}, ${7.4 - b * 0.9} ${25 - b * 0.7}, ${6.6 - b} 28.5, ${7.4 - b * 0.9} ${32 + b * 0.7}, 12 ${34 + b}, 31 ${34 + b}`;
  const arrow = (x: number, y: number, dir: number) => shift('-1 -2, 1.1 0*, -1 2', x, y, 1, dir > 0 ? 0 : 180);
  return [
    ink('Tabak', ICE, circ(22, 23, 25)),
    ink('Bant', AMBER, edge(3.3, -3.3), edge(-3.3, 3.3)),
    ink('Oklar', YELLOW, ...[17, 24, 31].map((x) => arrow(x, 12, 1)), ...[31, 24, 17].map((x) => arrow(x, 23, -1)), ...[15, 22, 29].map((x) => arrow(x, 34, 1))),
    ink('Köfteler', RED, ...[[5.6, 12.6], [38.4, 33.4]].flatMap(([x, y]) => [shift('3.8 0*, 1.9 3.3*, -1.9 3.3*, -3.8 0*, -1.9 -3.3*, 1.9 -3.3*z', x, y), dot(x, y)])),
    ink('Çatal', ICE, '-15.6 4, -15.6 12, -12 16, -8.4 12, -8.4 4', '-12 4, -12 12.6'),
    ink('Sap', RED, '-12 19, -12 42'),
  ];
}

/** They heard the furnaces. */
const bugAttack = (): TemplatePart[] => [
  ink('Kabuk', RED, '22 -6, 13.6 -3.4, 10 4, 11.6 12, 17 16.6, 27 16.6, 32.4 12, 34 4, 30.4 -3.4z', '22 -2.4, 22 13'),
  ink('Çizgiler', AMBER, ...both('19.6 0.4, 14.2 3.2', '19.6 6.8, 14 9.8')),
  ink('Kafa', RED, '14.6 19, 13.8 24, 17.4 28.6, 22 29.8, 26.6 28.6, 30.2 24, 29.4 19'),
  ink('Gözler', YELLOW, ...both(dot(18.4, 23))),
  ink('Çeneler', AMBER, ...both('14.6 29.4, 13 33.6, 16 36.2, 20 35')),
  ink('Bacaklar', RED, ...both('8.4 0.4, 2 -4.4*, -3.6 2', '7.8 6, 0 4.6*, -6.4 13', '9.4 12.6, 3 14.6*, -1.4 26')),
  ink('Duvar', ICE, ...[-5.4, 8.3, 22, 35.7, 49.4].map((x) => shift('5.6 7*, -5.6 7*, -5.6 0*, 5.6 0*z', x, 38.6))),
  ink('Alarm', YELLOW, '60 34.4*, 48.4 34.4*, 54.2 24.4*z'),
];

/** One plate, three cables, one board. */
const chipRecipe = (): TemplatePart[] => [
  ink('Plaka', ICE, '-3 19*, -13 19*, -9 8*, 1 8*z', '-7.4 13.5, -1.6 13.5'),
  ink('Artı', RED, '8.4 8, 8.4 19', '2.8 13.5, 7.2 13.5', '9.6 13.5, 14 13.5'),
  ink('Kablolar', AMBER, ...[7, 13.5, 20].map((y) => `17 ${y}, 19.6 ${y - 1.8}, 22.6 ${y}, 25.6 ${y + 1.8}, 28.2 ${y}`)),
  ink('Ok', RED, '31.4 13.5, 36.6 13.5', '34.8 9.4, 38.8 13.5*, 34.8 17.6'),
  ink('Kart', GREEN, '61 24*, 42.6 24*, 42.6 3*, 61 3*z', '46.6 6.6, 46.6 11.6', '57 15.6, 57 20.4'),
  ink('Çip', ICE, '55 17*, 48.6 17*, 48.6 10*, 55 10*z'),
  ink('Bir', ICE, ...word('1', -6.4, 28, 0, 1.6)),
  ink('Üç', AMBER, ...word('3', 22.6, 28, 0, 1.6)),
  ink('Sonuç', GREEN, ...word('1', 51, 28, 0, 1.6)),
  ink('Bant', YELLOW, '-13 43.4, 61 43.4'),
];

/** Just this one belt. */
const fourAm = (): TemplatePart[] => [
  ink('Saat', ICE, '48 13.6*, -4 13.6*, -4 -3.4*, 48 -3.4*z', '2 16, 0.4 20', '42 16, 43.6 20'),
  ink('04:00', RED, ...word('04:00', 22, 0, 2.7, 1.45)),
  ink('Bir bant', AMBER, ...word('BİR BANT', 22, 24.4, 1.7, 1)),
  ink('Daha', AMBER, ...word('DAHA', 22, 35.4, 1.9, 1)),
  ink('Ay', YELLOW, '2.4 34, -3 35.4, -4.6 40, -1.4 44, 4 43.6!, 0.4 39z'),
  ink('Oklar', GREEN, ...[41.4, 46.4].map((x) => shift('0 0, 3 3.5*, 0 7', x, 35.4))),
];

/** Five colours of progress on one belt. */
function scienceBelt(): TemplatePart[] {
  const xs = [-4, 9, 22, 35, 48];
  const colors = [RED, GREEN, ICE, YELLOW, AMBER];
  const names = ['Kırmızı', 'Yeşil', 'Mavi', 'Sarı', 'Turuncu'];
  return [
    ...xs.map((x, i) =>
      ink(`${names[i]} şişe`, colors[i], ...['-1.8 0, -1.8 5, -5.2 14*, 5.2 14*, 1.8 5, 1.8 0', '-3 -2.2, 3 -2.2', '-2.2 9.8, 2.2 9.8'].map((p) => shift(p, x, i % 2 ? 4 : 2)))),
    ink('Bant', ICE, '22 21, -6 21, -11 25, -6 29, 50 29, 55 25, 50 21z'),
    ink('Tamburlar', AMBER, ...[-6.4, 3.1, 12.6, 22, 31.4, 40.9, 50.4].map((x) => dot(x, 25))),
    ink('Ayaklar', ICE, '-1 31.4, -3.4 39', '45 31.4, 47.4 39'),
    ink('Kabarcıklar', RED, dot(-4, -4.6)),
    ink('Yön', GREEN, '14 35, 28 35', '26.4 31.8, 30.4 35*, 26.4 38.2'),
  ];
}

const nod = maker('fabrika');

export const FACTORIO_NODS: NeonTemplate[] = [
  nod('buyumeli', 'Factory Must Grow', '🏭', 'Fabrika büyümeli: tek kural bu', mustGrow()),
  nod('oran', '1 : 20 : 40', '♨️', 'Bir pompa, yirmi kazan, kırk buhar motoru', steamRatio()),
  nod('spagetti', 'Bant Spagetti', '🍝', 'İlk fabrikan böyle görünüyordu', beltSpaghetti()),
  nod('bocekler', 'Böcek Saldırısı', '🪲', 'Dumanı gördüler, geliyorlar', bugAttack()),
  nod('yesil-devre', 'Yeşil Devre', '🟩', 'Bir demir, üç kablo, bitmeyen ihtiyaç', chipRecipe()),
  nod('bir-bant-daha', 'Bir Bant Daha', '🌙', 'Saat dört, bu son', fourAm()),
  nod('bilim', 'Bilim Bandı', '🧪', 'Kırmızı bitti, yeşil yolda, mavi hayal', scienceBelt()),
];
