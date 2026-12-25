/**
 * Buildings, trades, animals and coats of arms of the Middle Ages, all original designs drawn straight
 * onto the grid of kit.ts. ICE stands for stone, steel and wool, AMBER for wood, leather and warm light,
 * RED for cloth, tiles and glowing iron, YELLOW for gold, straw and sparks, GREEN for grass, leaves and
 * feathers.
 */
import type { NeonTemplate, TemplatePart } from '../../templates';
import { AMBER, GREEN, ICE, RED, YELLOW, both, circ, dot, ink, maker, mirrored, oval, r2, shift } from '../kit';

/** A path given along an axis: t units from (x, y) in the direction deg, o units to its right. */
const along = (x: number, y: number, deg: number, path: string): string => shift(path, x, y, 1, deg);

// ---------------------------------------------------------------- buildings

/** A keep between two unequal towers, high on a hill with a path winding up to the gate. */
const castle = (): TemplatePart[] => [
  ink(
    'Taş duvarlar',
    ICE,
    '14 35, 14 10.6*, 17.2 10.6*, 17.2 13.6*, 20.4 13.6*, 20.4 10.6*, 23.6 10.6*, 23.6 13.6*, 26.8 13.6*, 26.8 10.6*, 30 10.6*, 30 35',
    '1.8 37.4, 1.8 20.6*, 5.2 20.6*, 5.2 23.6*, 8.6 23.6*, 8.6 20.6*, 12 20.6*, 12 35',
    '32 35, 32 16*, 35.4 16*, 35.4 19*, 38.8 19*, 38.8 16*, 42.2 16*, 42.2 37.4',
  ),
  ink('Mazgallar', AMBER, '6.9 27, 6.9 31.4', '37.1 22.6, 37.1 27', '18.4 17.4, 18.4 21.8', '25.6 17.4, 25.6 21.8'),
  ink('Kapı', AMBER, '26 35.4*, 18 35.4*, 18 29, 22 25, 26 29z', '22 27.6, 22 33.6'),
  ink('Flamalar', RED, '22 9.4, 22 1.4*, 29 4!, 23.2 6.4', '37.1 14.8, 37.1 7.4*, 43 9.6!, 38.3 11.8'),
  ink('Tepe', GREEN, '0.6 42, 4.4 39.2, 10 37.8, 16.6 37.6', '27.4 37.6, 34 37.8, 39.6 39.2, 43.4 42'),
  ink('Yol', AMBER, '18.8 37.6, 16.6 40.2, 18.6 43', '25 37.6, 24.2 40, 27.2 43'),
];

/** Two swords behind a round shield whose field turns like a wheel. */
function barracks(): TemplatePart[] {
  const blade = ['28.9 13, 38 3.9*, 42.6 1.4!, 40.1 6*, 31 15.1', '31.4 12.6, 37.4 6.6'];
  const guard = '9.4 27.2, 12.4 31.6, 16.8 34.6';
  const grip = ['10.6 32, 7.2 35.4', '12 33.4, 8.6 36.8'];
  const arm = (i: number) => along(22, 22, i * 60 + 20, '4.4 0, 7 1.2, 9.2 3.4');
  return [
    ink('Çelik', ICE, ...both(...blade), circ(22, 22, 2.8)),
    ink('Kalkan', RED, circ(22, 22, 11.2), ...[0, 1, 2, 3, 4, 5].map(arm)),
    ink('Balçaklar', YELLOW, ...both(guard), dot(5.8, 38.2, 135), dot(38.2, 38.2, 45)),
    ink('Kabzalar', AMBER, ...both(...grip)),
  ];
}

/** A straw target on its stand, two arrows in it. */
function archery(): TemplatePart[] {
  const arrows: [number, number][] = [
    [19, 20.4],
    [24.6, 30.2],
  ];
  const deg = -40;
  return [
    ink('Dış halka', ICE, circ(18, 21.4, 14.4, 135)),
    ink('Orta halka', RED, circ(18, 21.4, 9.6, 135)),
    ink('On ikiden', YELLOW, circ(18, 21.4, 4.8, 135)),
    ink('Sehpa', AMBER, '9 35, 5.4 43.4', '27 35, 30.6 43.4', '11.6 39, 24.4 39'),
    ink('Oklar', AMBER, ...arrows.map(([x, y]) => along(x, y, deg, '0 0, 23.4 0'))),
    ink('Tüyler', GREEN, ...arrows.flatMap(([x, y]) => ['16 1.2, 18 2.5*, 23.6 2.5', '16 -1.2, 18 -2.5*, 23.6 -2.5'].map((p) => along(x, y, deg, p)))),
  ];
}

/** A horse looking out of a horseshoe. */
const stable = (): TemplatePart[] => [
  ink(
    'Nal',
    ICE,
    '11.6 42*, 7 42*, 4.6 31, 4 20.4, 9 7.6, 22 2, 35 7.6, 40 20.4, 39.4 31, 37 42*, 32.4 42*, 34.8 31, 35.4 20.6, 31.4 11, 22 6.8, 12.6 11, 8.6 20.6, 9.2 31z',
  ),
  ink('Çiviler', YELLOW, '6.3 18.4, 7.4 13.6', '6.7 28.6, 6.3 23.8', '37.7 18.4, 36.6 13.6', '37.3 28.6, 37.7 23.8'),
  ink(
    'At',
    AMBER,
    // one line from the tip of the ear over nose and chin to the round cheek, then the throat
    '25.4 9, 23.2 12.4, 22.4 16, 20.2 19.8, 17.4 24.4, 14.6 29, 12.4 32.8, 13 36, 16 37.2, 19 35.6, 22 33.2, 26 31.2, 28 27.6, 27.2 23.4',
    '26.6 9.4, 26.8 13.4',
    '26.4 33.2, 26.2 37, 24.2 41.6',
    dot(21.8, 22.8, 300),
    dot(16, 33.2, 45),
  ),
  ink('Yele', RED, '28 12.8, 31.4 16.4, 33 21.6, 33 28, 31.2 35.4', '25.6 15.6, 28.6 18.6, 30.2 23, 30.4 28.4, 28.8 33.6'),
];

/** Red-hot iron on the anvil, the hammer coming down on it. */
const blacksmith = (): TemplatePart[] => [
  ink(
    'Örs',
    ICE,
    '35.6 22.6*, 14 22.6*, 3 23.6!, 8.4 27.6, 15 28.6, 18 31, 16.4 34.4, 12.6 35.4*, 12.6 38.6*, 34 38.6*, 34 35.4*, 30 34.4, 28.4 31, 30.6 28.4, 35.6 27.4*z',
  ),
  ink('Kütük', AMBER, '34.6 40.2*, 36.6 44.2*, 10 44.2*, 12 40.2*z'),
  ink('Kızgın demir', RED, '10.4 21.2, 32.6 21.2', '10.4 19.8, 32.6 19.8'),
  ink('Çekiç başı', ICE, '18.6 14.6*, 14 10*, 21.6 2.4*, 26.2 7*z'),
  ink('Sap', AMBER, '25 10, 37.6 22.6', '26.6 8.6, 39.2 21.2'),
  ink('Kıvılcımlar', YELLOW, '12.4 17.6, 8.6 15.8', '10.4 12.8, 6.8 9.2', '14.4 6.4, 12.8 2', '7.8 19.4, 3.2 18.6'),
];

/** A small abbey church: rose window of coloured glass over a pointed door, aisles on both sides. */
const chapel = (): TemplatePart[] => [
  ink('Duvarlar', ICE, '9.4 43, 9.4 23.4', '34.6 43, 34.6 23.4', '3.6 43, 3.6 32.4', '40.4 43, 40.4 32.4', '12.6 44.6, 31.4 44.6'),
  ink('Çatı', RED, '6.2 24.6, 22 9!, 37.8 24.6', '8 27.6, 2 31.8', '36 27.6, 42 31.8'),
  ink('Haç', YELLOW, '22 7.6, 22 -0.6', '19 2.4, 25 2.4'),
  ink('Gül pencere', ICE, circ(22, 21.4, 6)),
  ink('Kırmızı camlar', RED, circ(22, 18.2, 1.65, 90), circ(22, 24.6, 1.65, 270)),
  ink('Yeşil camlar', GREEN, circ(18.8, 21.4, 1.65, 0), circ(25.2, 21.4, 1.65, 180)),
  ink('Kapı', AMBER, '27.4 43*, 16.6 43*, 16.6 36.4, 18.4 32.6, 22 29.4*, 25.6 32.6, 27.4 36.4z', '22 33, 22 41.4'),
  ink('Yan pencereler', YELLOW, '13 39.6, 13 34', '31 39.6, 31 34'),
];

/** An anchor on its line, let down through the waves to where the fish are. */
const harbour = (): TemplatePart[] => [
  ink(
    'Çapa',
    ICE,
    '20.4 13, 20.4 33.6, 15.4 32.4, 10.6 28.4, 8.8 24.4',
    '23.6 13, 23.6 33.6, 28.6 32.4, 33.4 28.4, 35.2 24.4',
    '4.4 26.6, 7.4 20!, 12.4 25.4',
    '39.6 26.6, 36.6 20!, 31.6 25.4',
    '6.4 28.6, 11.6 34.4, 17.4 37.2, 22 40.4, 26.6 37.2, 32.4 34.4, 37.6 28.6',
    circ(22, 5, 3.4),
  ),
  ink('Çipo', AMBER, '32 9.6*, 12 9.6*, 12 12*, 32 12*z'),
  ink('Halat', YELLOW, '26.8 4.4, 30.4 2.2, 34 4.4, 37.6 6.4, 41.4 3.6'),
  ink('Dalgalar', GREEN, '1.6 17.4, 5 15, 8.4 17.2, 11.8 19.2, 15 17, 18 15.6', '26 15.6, 29 17, 32.2 19.2, 35.6 17.2, 39 15, 42.4 17.4'),
  ink('Balık', RED, oval(36.6, 39.6, 3.8, 2.2), '43.6 36.8, 41.6 39.6*, 43.6 42.4'),
];

/** A market stall: striped awning, fruit on the counter, the scales standing in the middle. */
function market(): TemplatePart[] {
  /** x on the awning, u = 0 at its left edge, 1 at the right, at height y */
  const at = (u: number, y: number) => {
    const half = 14.6 + ((y - 3) * 5.4) / 10.6;
    return r2(22 - half + 2 * half * u);
  };
  const seam = (i: number) => `${at(i / 5, 4.4)} 4.4, ${at(i / 5, 13.4)} 13.4`;
  const stripe = (i: number) => `${at((i + 0.5) / 5, 4.4)} 4.4, ${at((i + 0.5) / 5, 15)} 15`;
  const scallop = (i: number) => `${r2(at(i / 5, 14.6) + 0.5)} 14.6, ${at((i + 0.5) / 5, 14.6)} 18, ${r2(at((i + 1) / 5, 14.6) - 0.5)} 14.6`;
  const pile = (x: number) => [circ(x - 2.35, 28.6, 1.7), circ(x + 2.35, 28.6, 1.7), circ(x, 24.5, 1.7)];
  /** a pan on its two cords */
  const pan = (x: number) => `${x - 0.5} 23, ${x - 2.6} 28*, ${x + 2.6} 28*, ${x + 0.5} 23`;
  return [
    ink('Tente dikişleri', ICE, '36 3, 8 3', ...[0, 1, 2, 3, 4, 5].map(seam), ...[1, 3].map(scallop)),
    ink('Kırmızı şeritler', RED, ...[0, 2, 4].flatMap((i) => [stripe(i), scallop(i)])),
    ink('Direkler', AMBER, '3.6 19.4, 3.6 30', '40.4 19.4, 40.4 30', '6 36.4, 6 43.4', '38 36.4, 38 43.4'),
    ink('Tezgâh', AMBER, '42.4 31.4*, 1.6 31.4*, 1.6 35*, 42.4 35*z'),
    ink('Terazi', YELLOW, '16 21.6, 28 21.6', '22 22.8, 22 30.2', pan(17), pan(27)),
    ink('Elmalar', GREEN, ...pile(9.4)),
    ink('Portakallar', RED, ...pile(34.6)),
  ];
}

/** An open book, a quill finishing the last line. */
function university(): TemplatePart[] {
  const page = '21 21.6, 17.4 18.8, 11 18, 3.6 20*, 3.6 36.6*, 11 34.6, 17.4 35.4, 21 38';
  return [
    ink('Sayfalar', ICE, page, mirrored(page), '22 23.4, 22 37'),
    ink('Kapak', RED, '1.6 22.4, 1.6 39.4*, 11 37.4, 17 38.4, 22 41.4, 27 38.4, 33 37.4, 42.4 39.4*, 42.4 22.4'),
    ink('Satırlar', AMBER, '6.4 23.4, 11.6 22, 18 23.8', '6.4 27.4, 11.6 26, 18 27.8', '6.4 31.4, 11.6 30, 18 31.8', '26 23.8, 29 22.6, 33 22.2', '26 27.8, 29 26.6, 32 26.2', '26 31.8, 28.4 30.6, 30.8 30.2'),
    ink('Tüy kalem', YELLOW, '32.4 30, 34.4 21.6, 40.2 5'),
    ink('Tüy', GREEN, '34.2 17, 32.6 11, 35.4 4.6, 41.8 -0.6!, 43.6 7, 41.4 13, 37.6 17'),
  ];
}

/** A tower mill with its four cloth sails, wheat growing at its foot. */
function mill(): TemplatePart[] {
  const hub: [number, number] = [22, 17.4];
  const turns = [80, 170, 260, 350];
  const wheat = ['5.2 44, 5.2 32.6', '3.6 44, 3.2 39, 0.6 35', '6.8 44, 7.2 39, 9.8 35'];
  return [
    ink('Kule', ICE, '15 25, 11.8 43.2', '29 25, 32.2 43.2', '11 44.6, 33 44.6'),
    ink('Külah', RED, '29.4 23.4*, 14.6 23.4*, 14.6 16.4, 17.4 12.2, 22 10.6, 26.6 12.2, 29.4 16.4z'),
    ink('Kanat kolları', AMBER, ...turns.map((a) => along(...hub, a, '2.4 0, 19 0'))),
    ink('Yelken bezleri', ICE, ...turns.map((a) => along(...hub, a, '8.8 1.3, 8.8 5.4*, 19 5.4*, 19 1.3'))),
    ink('Göbek', YELLOW, dot(...hub)),
    ink('Kapı', AMBER, '25 43, 25 40.4, 22 37.8, 19 40.4, 19 43'),
    ink('Buğday', YELLOW, ...both(...wheat)),
  ];
}

/** An axe left in a tree stump, a young shoot already growing beside it. */
function lumber(): TemplatePart[] {
  const axe = (p: string) => along(18.6, 16.4, -18, p);
  return [
    ink(
      'Kütük',
      AMBER,
      oval(18.6, 30, 14.4, 5.2),
      '11.6 30.4, 14 32.6, 19 33.4, 24 32.4, 26.4 30',
      '4 32.4, 4.6 37.4, 0.8 43.4',
      '33.2 32.4, 32.6 37.4, 36.4 43.4',
      '11.4 37, 10.8 43',
      '18.6 37.4, 18.6 43.8',
      '25.8 37, 26.4 43',
    ),
    ink('Balta', ICE, axe('-6.4 10.8!, -3.4 5.6, -2.6 0.6, -2.6 -3.6*, 2.4 -3.6*, 2.4 0.6, 3.6 5.6, 7 9.6!')),
    ink('Sap', AMBER, axe('3.6 -1.4, 25 -1.4*, 25 1.4*, 3.8 1.4')),
    ink('Filiz', GREEN, '40 43.4, 39.2 38, 39.6 32.6', '37.6 30.4, 34 27.6, 33 21.6!, 37.6 24.4z', '40.8 30.4, 40.8 25.2, 45 21!, 44.6 27z'),
    ink('Yongalar', YELLOW, '9.4 21.4, 5.2 19', '11.4 15.6, 8.6 11.8', '7.4 25.8, 2.8 25.4'),
  ];
}

/** The mouth of a mine: timber frame in the rock, a cart of gold rolling out under the lantern. */
const mine = (): TemplatePart[] => [
  ink('Kaya', ICE, '1.8 33, 2.6 27, 1.4 21, 5.2 15.8, 6.4 9.6, 12.8 6.8, 18.4 2.6, 25.4 4.4, 32 4.2, 36.6 9, 38.8 15.4, 42.6 20.6, 41.2 27, 42.2 33'),
  ink('Ahşap çerçeve', AMBER, '35.4 11.4*, 8.6 11.4*, 8.6 14.8*, 35.4 14.8*z', '8.8 16.2, 7.8 42.4', '35.2 16.2, 36.2 42.4', '10.2 22.4, 15.6 16.4', '33.8 22.4, 28.4 16.4'),
  ink('Vagon', ICE, '30 36.4*, 14 36.4*, 12.2 28.4*, 31.8 28.4*z', '15.4 32.6, 28.6 32.6', circ(17.6, 39.8, 2), circ(26.4, 39.8, 2)),
  ink('Altın', YELLOW, '13.2 27, 15.2 23.6, 18.4 24, 20.4 21, 24.2 20.8, 25.8 23.8, 29 23.4, 30.8 27', '18.4 26.8, 21.6 24.6, 25 26.6'),
  ink('Ray', AMBER, '10.4 43.2, 33.6 43.2'),
  ink('Fener', RED, dot(22, 17.4, 270)),
];

/** A stone watch tower with the signal fire lit on its timbered platform. */
const beacon = (): TemplatePart[] => [
  ink(
    'Taş kule',
    ICE,
    '15.4 21.8, 13.2 43',
    '28.6 21.8, 30.8 43',
    '33 20.2*, 11 20.2*, 11 13*, 15.4 13*, 15.4 16*, 19.8 16*, 19.8 13*, 24.2 13*, 24.2 16*, 28.6 16*, 28.6 13*, 33 13*z',
    '16.8 30.6, 21 31',
    '23.4 27.6, 27.4 27.2',
    '23.4 34, 28 33.6',
  ),
  ink('Payandalar', AMBER, '10.4 21.6, 13.4 26.2', '33.6 21.6, 30.6 26.2'),
  ink('Mazgal', YELLOW, '20.2 22.6, 20.2 27.2'),
  ink('Kapı', AMBER, '25 43, 25 40, 22 37, 19 40, 19 43'),
  ink('Alev', RED, '16.8 11.8, 14.8 8.2, 17 4.6, 17.8 0.8', '27.2 11.8, 29.4 8.2, 27.8 5, 24.2 3, 23.6 -1.2'),
  ink('Köz', YELLOW, '20.4 11.6, 19 8.8, 21.2 5.2', '23.8 11.6, 25.2 9.2, 23.4 6.6'),
  ink('Çimen', GREEN, '2.4 43.6, 6.4 42.4, 11.4 43.4', '32.6 43.4, 37.6 42.4, 41.6 43.6'),
];

/** A gatehouse with the portcullis half up, banners down its two towers. */
function gatehouse(): TemplatePart[] {
  return [
    ink(
      'Taş duvarlar',
      ICE,
      ...both('1.8 42, 1.8 7*, 5.2 7*, 5.2 10*, 8.6 10*, 8.6 7*, 12 7*, 12 42'),
      '13.2 15*, 16.6 15*, 16.6 18*, 20.2 18*, 20.2 15*, 23.8 15*, 23.8 18*, 27.4 18*, 27.4 15*, 30.8 15',
      '15 42, 15 30.4, 17.4 25.8, 22 23.2, 26.6 25.8, 29 30.4, 29 42',
    ),
    ink('Demir parmaklık', AMBER, '18.4 28, 18.4 38.4', '22 25.4, 22 40', '25.6 28, 25.6 38.4', '16.4 33.2, 27.6 33.2'),
    ink('Sancaklar', RED, ...both('9.6 14.6*, 4.2 14.6*, 4.2 27*, 6.9 31.4*, 9.6 27*z')),
    ink('Armalar', YELLOW, ...both('6.9 18, 6.9 23.6')),
  ];
}

/** A great mosque: dome over half domes, two pencil minarets with their balconies. */
function wonder(): TemplatePart[] {
  return [
    ink('Kubbeler', ICE, '13 23.4, 13.8 17.8, 17 13.4, 22 11.8, 27 13.4, 30.2 17.8, 31 23.4', ...both('7.6 33.4, 8.2 29.4, 10.4 27, 13 26.4'), '31.4 25*, 12.6 25'),
    ink('Duvarlar', AMBER, ...both('7.4 43, 7.4 35*, 15.2 35'), '27.4 43, 27.4 36, 25.6 32.2, 22 29.4*, 18.4 32.2, 16.6 36, 16.6 43'),
    ink('Kemerler', YELLOW, ...both('9.8 43, 9.8 40.2, 12 37.6, 14.2 40.2, 14.2 43'), '16.6 21.4, 16.6 17.8', '22 21.4, 22 16.4', '27.4 21.4, 27.4 17.8'),
    ink('Minareler', ICE, ...both('1.4 43, 1.4 23', '4 43, 4 23', '0 21.6, 5.4 21.6', '2.7 20.4, 2.7 4')),
    ink('Hilal', YELLOW, '20.6 2.6, 19.9 5, 22 7.4, 24.1 5, 23.4 2.6', '22 8.6, 22 10.6'),
  ];
}

/** A shrine the shape of a little house, the way goldsmiths made them: arcade, gems, cross on the ridge. */
const reliquary = (): TemplatePart[] => [
  ink('Çatı', YELLOW, '37.4 25*, 6.6 25*, 11.6 13.6*, 32.4 13.6*z', '10.6 23.4, 14.4 15.4*, 18.2 23*, 22 15.4*, 25.8 23*, 29.6 15.4*, 33.4 23.4'),
  ink('Gövde', AMBER, '38 40*, 6 40*, 6 26.6*, 38 26.6*z', ...[11.4, 22, 32.6].map((x) => `${x - 3.6} 38.6, ${x - 3.6} 32.4, ${x} 28.4, ${x + 3.6} 32.4, ${x + 3.6} 38.6`)),
  ink('Yakutlar', RED, circ(11.4, 34.2, 1.7), circ(32.6, 34.2, 1.7)),
  ink('Zümrüt', GREEN, circ(22, 34.2, 1.7)),
  ink('Haç', YELLOW, '22 12.2, 22 1.6', '17.6 5.8, 26.4 5.8'),
  ink('Işıma', ICE, '13.4 11, 10.2 7.4', '30.6 11, 33.8 7.4', '6.6 16.6, 2 14.6', '37.4 16.6, 42 14.6'),
  ink('Ayaklar', AMBER, '5 41.6, 10.6 41.6', '33.4 41.6, 39 41.6'),
];

/** A sheep seen from the front, all fleece, with a bell under its chin. */
function sheep(): TemplatePart[] {
  /** bumps between two circles, a bump at the very bottom */
  const wool = Array.from({ length: 22 }, (_, i) => {
    const a = ((90 + (i * 360) / 22) * Math.PI) / 180;
    const r = i % 2 ? 13.6 : 17;
    return `${r2(22 + r * Math.cos(a))} ${r2(19.6 + r * Math.sin(a))}${i % 2 ? '*' : ''}`;
  });
  return [
    ink('Yün', ICE, `${wool.join(',')}z`, '14.6 13.4, 15.4 10, 19.2 10.6*, 22 8, 24.8 10.6*, 28.6 10, 29.4 13.4'),
    ink('Yüz', AMBER, '16.4 15.4, 16.2 20.6, 18.2 26, 22 28.4, 25.8 26, 27.8 20.6, 27.6 15.4'),
    ink('Kulaklar', AMBER, ...both('14.4 16.6, 10.4 15, 8.2 17.6, 10.2 20.4, 14.4 19.8z')),
    ink('Gözler', YELLOW, ...both(dot(19.4, 18.8))),
    ink('Burun', RED, '19.8 23, 22 24.6, 24.2 23'),
    ink('Çan', YELLOW, circ(22, 32, 1.7)),
    ink('Bacaklar', AMBER, ...both('13.4 37.4, 13.4 43*, 17.4 43*, 17.4 38.6')),
    ink('Çimen', GREEN, ...both('2 43.6, 10.6 43.6', '4.4 41.6, 2.6 37.4')),
  ];
}

/** A wild boar with its bristles up, about to charge. */
const boar = (): TemplatePart[] => [
  ink(
    'Gövde',
    AMBER,
    '12.6 16.6, 9 20.6, 4.6 22.6*, 2.6 28.6*, 8.4 30.6, 13.2 32, 14.8 36.4, 15.4 41.6*, 19.2 41.6*, 19.2 37, 21 33.4, 27 34, 32.8 32.6, 36.4 36.6, 36.8 41.6*, 40.6 41.6*, 41 36.4, 39.4 31, 40.6 25, 38.6 20, 34 16.2, 28 13.8, 22 13.2, 18.6 14.6',
    '14.2 15.2, 13.2 9.8!, 17.8 12.6',
    '23 18.4, 25 22.8, 23.4 27.8',
    '34 21.4, 32 25.4, 33.6 29.4',
  ),
  ink('Arka bacaklar', RED, '23.4 36, 23 42.2', '31.6 35.4, 32 42.2'),
  ink('Kabaran kıllar', RED, '19.4 11.4, 20.6 6.2', '22.8 11, 24.8 5.6', '26.2 11.2, 29 6', '29.6 12, 33 7.2', '33 13.4, 36.8 9.4', '36.4 15.8, 40.4 12.6'),
  ink('Dişler', ICE, '6 28, 9.8 27.2, 11.2 23.8, 10.6 20.6'),
  ink('Göz', YELLOW, dot(15, 20.8)),
  ink('Kuyruk', AMBER, '41.8 20.8, 44 23, 43 26.8'),
  ink('Çimen', GREEN, '0.6 43.6, 13.6 43.6', '25 43.6, 30 43.6'),
];

/** A turkey showing off its fan, the head turned to see who is watching. */
function turkey(): TemplatePart[] {
  /** a tail feather in the direction a, r measured from the middle of the fan */
  const feather = (a: number) =>
    [
      [12.4, -6.4],
      [17.4, -7.8],
      [21, 0],
      [17.4, 7.8],
      [12.4, 6.4],
    ]
      .map(([r, d]) => `${r2(22 + r * Math.cos(((a + d) * Math.PI) / 180))} ${r2(24 + r * Math.sin(((a + d) * Math.PI) / 180))}`)
      .join(',');
  const fan = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => feather(182 + i * 22));
  return [
    ink('Koyu tüyler', RED, ...fan.filter((_, i) => i % 2 === 0)),
    ink('Açık tüyler', AMBER, ...fan.filter((_, i) => i % 2 === 1)),
    ink('Gövde', AMBER, '24.6 38.4, 19.4 38.4, 14.8 35, 13.8 30, 16.6 25.4, 18.8 21.4, 18.6 16.8, 22 13.6, 25.6 16.4, 26 21.4, 28.4 25.4, 30.4 30, 29.4 35z'),
    ink('Göz', YELLOW, dot(22, 17.6, 300)),
    ink('Gaga', YELLOW, '17.2 16.6, 13.4 18.8'),
    ink('Gerdan', RED, '16.8 19.4, 16.6 22, 14 24.2', '22.4 20.8, 23 24, 21.4 27.2'),
    ink('Göğüs tüyleri', YELLOW, '18.2 29.4, 22 32, 25.8 29.4', '19.4 33.6, 22 35.6, 24.8 33.6'),
    ink('Bacaklar', YELLOW, '19 39.8, 19 43.8*, 15 43.8', '25 39.8, 25 43.8*, 29 43.8'),
  ];
}

/** A lion's face in a mane that waves like flames. */
function lionArms(): TemplatePart[] {
  const mane = Array.from({ length: 24 }, (_, i) => {
    const a = ((90 + i * 15) * Math.PI) / 180;
    const r = i % 2 ? 11 : 14.2;
    return `${r2(22 + r * Math.cos(a))} ${r2(19.6 + r * Math.sin(a))}${i % 2 ? '*' : ''}`;
  });
  return [
    ink('Kalkan', RED, '40 1.4*, 4 1.4*, 4 25, 9 36, 22 44!, 35 36, 40 25z'),
    ink('Yele', AMBER, `${mane.join(',')}z`),
    ink('Kulaklar', YELLOW, ...both('13.8 17, 13.2 12.6, 17 11, 19.6 13')),
    ink('Çene', YELLOW, '14.6 21, 16.6 26, 22 28.6, 27.4 26, 29.4 21'),
    ink('Gözler', GREEN, ...both(dot(18, 16.8))),
    ink('Burun', RED, '19 20.4, 25 20.4'),
    ink('Ağız', AMBER, '17.4 22.6, 19.4 24.8, 22 22.6*, 24.6 24.8, 26.6 22.6'),
    ink('Altın top', YELLOW, circ(22, 38, 1.7)),
  ];
}

/** A tower under a crescent, an olive branch on each side. */
const towerArms = (): TemplatePart[] => [
  ink('Kalkan', YELLOW, '39 2.4*, 5 2.4*, 5 25, 9.8 35.6, 22 43.6, 34.2 35.6, 39 25z'),
  ink(
    'Kule',
    ICE,
    '26.8 36.4*, 17.2 36.4*, 17.2 23.4*, 14 23.4*, 14 16*, 17.4 16*, 17.4 18.8*, 20.4 18.8*, 20.4 16*, 23.6 16*, 23.6 18.8*, 26.6 18.8*, 26.6 16*, 30 16*, 30 23.4*, 26.8 23.4*z',
  ),
  ink('Kapı', AMBER, '20 34.8, 20 31.2, 22 29, 24 31.2, 24 34.8'),
  ink('Pencere', YELLOW, '22 21.6, 22 26'),
  ink('Hilal', RED, '24.8 5.8, 21.6 5.2, 18.8 7.2, 18.8 10.6, 21.6 12.6, 24.8 12'),
  ink('Yıldız', YELLOW, dot(24.2, 8.9)),
  ink('Zeytin dalları', GREEN, ...both('13.6 34.4, 10.6 28.6, 9.6 21.6', '12.2 25.4, 13 21.4')),
];

/** A crown over a shield with a chevron, laurel around it. */
function crownArms(): TemplatePart[] {
  const laurel = ['14.6 43.4, 8 39, 4.6 32, 4.6 24', '6 40.4, 2 40', '3.4 34.6, -0.4 32.4', '3 28, 0 24.6', '4.4 22.4, 3.4 18.4'];
  return [
    ink('Kalkan', AMBER, '34.8 17.2*, 9.2 17.2*, 9.2 28.6, 13 37, 22 43.4*, 31 37, 34.8 28.6z'),
    ink('Çatı', RED, '12.4 29.6, 22 21.4*, 31.6 29.6', '14 33.6, 22 26.6*, 30 33.6'),
    ink('Altın toplar', YELLOW, ...both(dot(14.6, 21.6)), circ(22, 35.4, 1.9)),
    ink('Taç', YELLOW, '32 14.8*, 12 14.8*, 12 11.8*, 32 11.8*z', '12.2 10.6, 9.8 3.2!, 15.8 7.6, 22 -0.8!, 28.2 7.6, 34.2 3.2!, 31.8 10.6'),
    ink('Yakut', RED, dot(22, 6.6)),
    ink('Defne', GREEN, ...both(...laurel)),
  ];
}

/** A wheelbarrow heaped with the harvest. */
const wheelbarrow = (): TemplatePart[] => [
  ink('Tekerlek', ICE, circ(7.8, 35.6, 6.8, 45), circ(7.8, 35.6, 2, 180)),
  ink('Tekne', AMBER, '33.6 28*, 15 30*, 10.4 19*, 37 19*z', '14.6 23, 34 23'),
  // the beams run from the axle to the handles
  ink('Kollar', AMBER, '11 34.4, 17 32.4, 34 30.2, 44.4 25.6', '36 27, 43.4 23.6'),
  ink('Ayak', AMBER, '28.4 32.4, 28.4 42.4*, 32 42.4*, 32 32'),
  ink('Lahanalar', GREEN, circ(15.4, 14.4, 3.2, 90), circ(31.6, 14.4, 3.2, 90)),
  ink('Balkabakları', YELLOW, circ(19.4, 7.4, 3.2, 90), circ(27.6, 7.4, 3.2, 90)),
  ink('Elma', RED, circ(23.5, 14.4, 3.2, 90)),
  ink('Yol', GREEN, '14 43.8, 26.4 43.8', '34 43.8, 43.4 43.8'),
];

// ---------------------------------------------------------------- the lists

const item = maker('orta');

export const MEDIEVAL_TRADES: NeonTemplate[] = [
  item('kale', 'Tepe Kalesi', '🏰', 'Yol biter, kapı başlar', castle()),
  item('kilic-kalkan', 'Kılıç ve Kalkan', '⚔️', 'Kapıda nöbet hiç bitmez', barracks()),
  item('hedef', 'Hedef Tahtası', '🎯', 'İkinci ok biraz rüzgâra geldi', archery()),
  item('nal', 'At ve Nal', '🐴', 'Uğuru da burada, sahibi de', stable()),
  item('demirci', 'Örs ve Çekiç', '⚒️', 'Demir tavında dövülür', blacksmith()),
  item('sapel', 'Dağ Şapeli', '⛪', 'Gül pencereden renkli ışık düşer', chapel()),
  item('capa', 'Liman Çapası', '⚓', 'Çapa atıldı, balıklar meraklı', harbour()),
  item('pazar', 'Pazar Tezgâhı', '🍎', 'Terazi şaşmaz, pazarlık olur', market()),
  item('kitap', 'Kitap ve Tüy Kalem', '📖', 'Mürekkep kurumadan bir satır daha', university()),
  item('degirmen', 'Yel Değirmeni', '🌾', 'Rüzgâr çalışır, değirmenci uyur', mill()),
  item('balta', 'Balta ve Kütük', '🪓', 'Oduncu molada, balta kütükte', lumber()),
  item('maden', 'Altın Madeni', '⛏️', 'Vagon dolu, fener yanıyor', mine()),
  item('isaret-kulesi', 'İşaret Kulesi', '🔥', 'Gözcü ateşi yaktı: gelen var', beacon()),
  item('sur-kapisi', 'Sur Kapısı', '🚪', 'Gün batınca kapanır', gatehouse()),
  item('ulu-cami', 'Ulu Cami', '🕌', 'Kubbe ortada, minareler iki yanda', wonder()),
  item('altin-sandik', 'Altın Sandık', '✨', 'İçinde ne var, bilen yok', reliquary()),
  item('hasat-arabasi', 'Hasat Arabası', '🛞', 'Tek teker, bir bahçe dolusu', wheelbarrow()),
];

export const MEDIEVAL_ARMS: NeonTemplate[] = [
  item('koyun', 'Çanlı Koyun', '🐑', 'Sürünün en yünlüsü', sheep()),
  item('yaban-domuzu', 'Yaban Domuzu', '🐗', 'Sırtı diken, huyu ters', boar()),
  item('hindi', 'Kabaran Hindi', '🦃', 'Kendini tavus sanıyor', turkey()),
  item('aslan-armasi', 'Aslan Arması', '🦁', 'Yelesi alev, bakışı sakin', lionArms()),
  item('kule-armasi', 'Kule Arması', '🛡️', 'Burç, hilal ve zeytin dalı', towerArms()),
  item('tac-armasi', 'Taç Arması', '👑', 'Taç üstte, defne iki yanda', crownArms()),
];
