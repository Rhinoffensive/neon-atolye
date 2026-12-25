/**
 * What a DOTA player recognises at once: three lanes and a river, the argument about mid, a donkey on
 * its way. Own drawings of situations, no hero or item of the game.
 */
import type { NeonTemplate, TemplatePart } from '../../templates';
import { AMBER, GREEN, ICE, RED, YELLOW, arc, circ, dot, ink, maker, r2, shift } from '../kit';
import { word } from '../letters';

/** The battlefield from above. */
function laneMap(): TemplatePart[] {
  // the river runs down the other diagonal, its banks swinging together
  const bank = (side: number) =>
    Array.from({ length: 8 }, (_, i) => {
      const t = 5.4 + i * 4.75;
      const off = (side * 1.7 + 0.9 * Math.sin(i * 1.25)) * 0.707;
      return `${r2(t + off)} ${r2(t - off)}`;
    }).join(',');
  const tree = (x: number, y: number) => shift('-2.8 2.4, 0 -2.4*, 2.8 2.4', x, y);
  return [
    ink('Koridorlar', YELLOW, '2 27, 2 19.8', '2 14.2, 2 2*, 14.2 2', '19.8 2, 27 2', '17 42, 24.2 42', '29.8 42, 42 42*, 42 29.8', '42 24.2, 42 17', '12.6 31.4, 16 28', '28 16, 31.4 12.6'),
    ink('Nehir', ICE, bank(1), bank(-1)),
    ink('Yeşil üs', GREEN, arc(0, 44, 11, -90, 0), circ(3.4, 40.6, 2)),
    ink('Yeşil kuleler', GREEN, dot(2, 29.6), dot(2, 17), dot(14.4, 42), dot(27, 42), dot(10.7, 33.3), dot(17.9, 26.1)),
    ink('Kırmızı üs', RED, arc(44, 0, 11, 90, 180), circ(40.6, 3.4, 2)),
    ink('Kırmızı kuleler', RED, dot(29.6, 2), dot(17, 2), dot(42, 14.4), dot(42, 27), dot(33.3, 10.7), dot(26.1, 17.9)),
    ink('Orman', AMBER, tree(9, 21), tree(21.6, 35.4), tree(22.4, 9.4), tree(35.4, 22)),
  ];
}

/** An offer nobody has ever refused politely. */
const midOrFeed = (): TemplatePart[] => [
  ink('Mid', RED, ...word('MID', 22, -5.4, 4.6, 1.95)),
  ink('Or feed', YELLOW, ...word('OR FEED', 22, 12.6, 1.9, 1.05)),
  ink('Mezar taşı', ICE, '6.6 45, 6.6 32, 11 25.4, 22 23.4, 33 25.4, 37.4 32, 37.4 45'),
  ink('Skor', RED, ...word('0/10', 22, 30, 1.8, 1.05)),
  ink('Toprak', AMBER, '-1.4 45, 4 45', '40 45, 45.4 45', '11 41.6, 33 41.6'),
  ink('Çimen', GREEN, '-0.4 41.6, -2.4 36.8', '2.4 41.6, 3 36.6', '41.4 41.6, 41 36.6', '44.4 41.6, 46.4 36.8'),
];

/** Air mail, with ears. */
const courier = (): TemplatePart[] => [
  ink(
    'Eşek',
    ICE,
    '33 14.4, 28.6 18.4, 25 22.6, 12.6 22.4, 6.8 25.4, 6 31, 7.4 36, 6.4 44*, 10.4 44*, 12 36*, 21.4 36*, 22 44*, 26 44*, 27 34.4, 30.6 28.8, 33.6 24.4, 38 25.6, 43 24, 43 19.6, 38.6 16z',
  ),
  ink('Kulaklar', ICE, '31.4 12.4, 28.4 6.6, 30.4 -0.6!, 34 5.6, 34 11.6', '36.4 13.4, 36.8 6.4, 40.8 1.4!, 41 8.4, 38.6 14'),
  ink('Göz', YELLOW, dot(36.4, 20)),
  ink('Heybe', AMBER, '21.4 33.6*, 12 33.6*, 12 25*, 21.4 25*z', '14.4 29.3, 19 29.3'),
  ink('Kanat', YELLOW, '20.6 20, 19.4 11.4, 13 4.4, 3 0.6!, 6.2 7.8, 1.4 9!, 7 14.2, 4 16.8!, 10 19.6, 15.8 20.2', '15.6 15.4, 13 10.8, 9.4 8'),
  ink('Kuyruk', ICE, '4 27.4, 0.6 31.4, 1.8 37'),
  ink('Atkı', RED, '28.4 22, 31.6 25.6'),
  ink('Rüzgâr', GREEN, '-9 24, -2.6 24', '-12 29, -3 29', '-9 34, -3 34'),
];

/** One game up, one game down. */
const rating = (): TemplatePart[] => [
  ink('Kalkan', ICE, '-5 -5.6*, 49 -5.6*, 49 26, 41 38.6, 22 48!, 3 38.6, -5 26z'),
  ink('Yukarı', GREEN, '18.4 1, 22 -2.4*, 25.6 1'),
  ink('+25', GREEN, '10 5, 10 15.6', '4.2 10.3, 8.8 10.3', '11.2 10.3, 15.8 10.3', ...word('25', 30.6, 4.6, 3, 1.6)),
  ink('Mmr', AMBER, ...word('MMR', 22, 19.6, 2.4, 1.1), '-1 23.4, 7 23.4', '37 23.4, 45 23.4'),
  ink('-25', RED, ...word('-25', 21, 30.4, 2.2, 1.1)),
  ink('Aşağı', RED, '19 40.4, 22 43.4*, 25 40.4'),
];

/** The last thing many people saw. */
function hook(): TemplatePart[] {
  const link = '5 0, 3 2.5, -3 2.5, -5 0, -3 -2.5, 3 -2.5z';
  const along = (t: number): [number, number] => [r2(26.4 + t * 0.951), r2(11 - t * 0.309)];
  return [
    ink('Kanca', ICE, '28.4 15*, 28.8 27, 24.2 39, 13 43.4, 3.4 37.4, 1.4 27.6, 5.4 18.6!, 6.2 28, 9 34, 14 37.2, 20.4 34.6, 24 26.6, 24.4 15*z'),
    ink('Halka', YELLOW, circ(26.4, 11, 2.7)),
    ink('Zincir', AMBER, ...[8.8, 19.6, 30.4].map((t) => shift(link, ...along(t), 1, -18))),
    ink('Damlalar', RED, dot(5, 13.6), dot(1.4, 8), dot(8.4, 5.4)),
    ink('Gel', RED, ...word('GEL!', 45.6, 17, 2.2, 1.3)),
    ink('Hız', GREEN, '34 32, 44 32', '32.6 37, 50 37', '29.6 42, 42 42'),
  ];
}

/** Dinner in the forest: the forest. */
const treeDinner = (): TemplatePart[] => [
  ink('Ağaç', GREEN, '19.4 25.6, 11 24.4, 6.4 18, 8.4 10, 14.4 3.6, 22 1.6, 25.6 3*, 25.2 7.6, 30.2 8.6*, 30.8 13.4, 36 14.4*, 35.6 21, 30.6 24.6, 24.6 25.6'),
  ink('Yapraklar', GREEN, '12 17.4, 14.4 20, 17.6 19', '15.4 10.4, 18.2 12.4, 21.4 11', '23 18.4, 26 20.4, 29.4 18.6'),
  ink('Gövde', AMBER, '19 34, 20 28', '25 34, 24 28'),
  ink('Tabak', ICE, '16.4 34.8, 4 36, -2 39.6, 5 43.4, 22 45, 39 43.4, 46 39.6, 40 36, 27.6 34.8'),
  ink('Çatal', ICE, '-12.4 6, -12.4 14, -8.6 18, -4.8 14, -4.8 6', '-8.6 6, -8.6 14.6'),
  ink('Bıçak', ICE, '48 4!, 53.4 11, 53.4 21.6*, 48 21.6*z'),
  ink('Saplar', RED, '-8.6 21, -8.6 42', '50.7 24.4, 50.7 42'),
  ink('Şifa', YELLOW, '39.6 5.4, 39.6 -3.4', '34.6 1, 38.4 1', '40.8 1, 44.6 1'),
];

/** Five in a row. */
const rampage = (): TemplatePart[] => [
  ink('Alevler', AMBER, ...[-4, 9, 22, 35, 48].map((x, i) => shift('-3.6 9, -4.2 4.4, -0.6 0.6, 0.4 -5!, 4 2.4, 4 9', x, i % 2 ? 0 : -3))),
  ink('Rampage', RED, ...word('RAMPAGE', 22, 13.4, 2.1, 1.25)),
  ink('Beş çarpı', YELLOW, ...[-4, 9, 22, 35, 48].flatMap((x) => ['-3.6 -4.2, -0.8 0*, -3.6 4.2', '3.6 -4.2, 0.8 0*, 3.6 4.2'].map((p) => shift(p, x, 31.4)))),
  ink('Alt çizgi', ICE, '-8 39.6, 52 39.6'),
];

const nod = maker('arena');

export const DOTA_NODS: NeonTemplate[] = [
  nod('harita', 'Üç Koridor', '🗺️', 'İki üs, bir nehir, kırk beş dakika', laneMap()),
  nod('mid', 'Mid or Feed', '😤', 'Ve öyle de oldu', midOrFeed()),
  nod('kurye', 'Kurye Eşek', '🫏', 'Kuryeyi kim kullandı?', courier()),
  nod('mmr', '+25 / −25', '📈', 'Bugün son maç, söz', rating()),
  nod('kanca', 'Kanca', '🪝', 'Ağacın arkası da güvenli değil', hook()),
  nod('agac-menusu', 'Ağaç Menüsü', '🌳', 'Can azsa bir ağaç ye', treeDinner()),
  nod('rampage', 'Rampage', '🔥', 'Beşi birden, tek seferde', rampage()),
];
