/**
 * Ultima Online items as neon drawings, traced like the spell icons from the game's own pictures:
 * the art of every item is laid under the 44 × 44 pixel grid of icon.ts and followed line by line.
 * Colours follow the art too: ICE for steel, stone and white cloth, AMBER for wood, cork and
 * leather, RED for blood, dark shading and red dye.
 */
import type { NeonTemplate, TemplatePart } from '../templates';
import { AMBER, GREEN, ICE, RED, YELLOW, circ, dot, ink, jag, oval, r2, shift } from './icon';

/** The same paths k times as large about the middle of the icon. */
const zoom =
  (k: number) =>
  (...paths: string[]): string[] =>
    paths.map((p) => shift(p, 22 * (1 - k), 22 * (1 - k), k));
/** Pixel position under `zoom(k)`. */
const zoomed = (k: number, v: number) => r2(22 + (v - 22) * k);

// ---------------------------------------------------------------- items

/** The prison wagon: plank walls around the roof, iron bars below, blood on the boards. */
function cage(): TemplatePart[] {
  const k = 1.4;
  const z = zoom(k);
  /** how far the slanting rims have come down at x: to the front corner at 20.4, then up again */
  const rim = (x: number) => (x < 20.4 ? x - 10 : 10.4 - (x - 20.4) * 1.02);
  const bar = (x: number) => `${x} ${r2(17.6 + rim(x))}, ${x} ${r2(24 + rim(x))}`;
  return [
    ink(
      'Kalaslar',
      AMBER,
      ...z(
        // battlements: every other board stands taller
        '10 14.6, 10 10.6*, 12.2 12.8',
        '12.9 15.5, 14.9 17.5',
        '15.6 16.2, 17.8 18.4',
        '18.8 19.2, 20.4 20.8*, 22.2 19',
        '22.9 21, 24.9 19',
        '25.4 15.8, 27.6 13.6*, 27.6 17.6',
        '11.2 9.2, 14 6.8',
        '15.4 5.8, 18 3.4*, 20.2 5.6',
        '20.9 8.4, 22.9 10.4',
        '23.6 8.8, 26.4 11.6',
        // the wall under them, then the floor frame
        '10 16.4, 20.4 26.8*, 27.6 19.4',
        '10 25.4, 20.4 35.8*, 27.6 28.4',
        '10 28, 20.4 38.4*, 27.6 31',
      ),
    ),
    ink('Parmaklıklar', ICE, ...z(...[10, 12, 14, 16, 18, 20.4, 22.8, 25.2, 27.6].map(bar))),
    ink('Kan', RED, ...z('14 11.6, 15.6 9.8, 17.4 10.8, 17 12.8, 15 13.2z', '19.4 15.8, 21.4 13.8, 23.4 15.2, 22.6 17, 20.6 17.4z')),
  ];
}

/** The game's bottle, 9 × 17 fat pixels: body, neck and the stepped cork. */
const FLASK = '17.5 14.4, 17.5 22.4*, 13.1 24.8*, 13.1 35.8*, 16.6 39*, 27.4 39*, 30.9 35.8*, 30.9 24.8*, 26.5 22.4*, 26.5 14.4';
const CORK = '17.5 12.2, 17.8 9.6, 20 7.8, 20.4 4.6, 22 3.2, 23.6 4.6, 24 7.8, 26.2 9.6, 26.5 12.2';

const healPotion = (): TemplatePart[] => [
  ink('Şişe', YELLOW, FLASK),
  ink('Mantar', AMBER, CORK, '19 11.8, 25 11.8'),
  ink('İksir', RED, '21.8 14.4, 21.8 21.4', '19.4 30, 27.6 30'),
  ink('İksirin gölgesi', AMBER, '19.4 34.6, 24.6 34.8, 27.4 33', '25 26.2, 28.4 26.4'),
  ink('Parıltı', ICE, '24.2 14.4, 24.2 19.8', '15.8 27.4, 15.8 33.4', '18.6 24.6, 22.4 26.4'),
];

/** The five bottles of an alchemist's shelf, in the colours of the game. */
function potionShelf(): TemplatePart[] {
  const kinds: [string, string][] = [
    ['Heal', YELLOW],
    ['Cure', AMBER],
    ['Refresh', RED],
    ['Agility', ICE],
    ['Poison', GREEN],
  ];
  const k = 0.55;
  const at = (i: number, p: string) => shift(p, 22 + 13 * (i - 2) - 22 * k, 22 * (1 - k), k);
  return [
    ...kinds.map(([name, color], i) => ink(name, color, at(i, FLASK), at(i, '16.6 30.2, 27.4 30.2'), at(i, '22 14.6, 22 22.8'))),
    ink('Mantarlar', AMBER, ...kinds.map((_, i) => at(i, '17.4 11.6, 17.8 7.4, 22 5, 26.2 7.4, 26.6 11.6'))),
    ink('Raf', AMBER, '-10.6 33.2, 54.6 33.2', '-10.6 35.2, 54.6 35.2'),
  ];
}

const keg = (): TemplatePart[] => [
  ink(
    'Fıçı',
    AMBER,
    '11 21.6, 11 13, 12.6 7, 16.2 3.7, 22.6 3.3, 29.2 3.7, 32.8 7, 34.6 13, 34.6 28, 32.6 34.4, 28.6 38, 22.6 39.2, 16.6 38, 13 34.6, 11.6 31.4',
    '13.4 13, 17 16.8, 22.6 18, 28.2 16.8, 32 13',
    '20.6 20, 20.8 23',
    '26 20, 26 22.6',
    '22.4 26.8, 22.4 33',
    '27 26.4, 27 32.6',
  ),
  ink('Kapağın örgüsü', RED, '14.2 9.6, 19 5.6', '16.6 12.6, 24.4 5.6', '20.4 14.4, 29 6.8', '25 15, 31 9.8'),
  ink('Çemberler', ICE, '20.4 24.6, 25.4 24.6, 30 23, 33 20.4', '14.6 32.8, 18.4 34.8, 23 35.2, 28 34.6, 32 31.6'),
  ink('Musluk', ICE, '9.4 23.2*, 14.4 23.2, 18.4 25.4, 18.4 29.8*, 9.4 29.8*z', '12.4 26.4, 15.8 26.6'),
];

/** Two strips of clean cloth, the way they lie in the backpack. */
const bandage = (): TemplatePart[] => [
  ink(
    'Sargı bezi',
    ICE,
    '8.8 19.6, 7.2 17.6, 7.4 13.6, 10.2 10.8, 15 10.8, 17.4 13.6, 19.4 12.6, 19.6 9.6, 22.2 8.2, 24.9 10, 25.4 14, 24.9 18.4, 22 20.6, 17 20.4, 14.6 17.6, 11 17.6z',
    '12.4 30.8, 10.8 28.4, 10.8 24.8, 12.8 22.8, 14.8 25.6, 17.6 26.4, 20.6 25.6, 22.8 22.8, 27.2 22.6, 29.4 25.4, 31.4 24.8, 31.8 21.8, 34.4 20.6, 37.2 22.6, 37.6 28.6, 35 33, 30 33.2, 27.4 30.2, 22.6 30.2, 20.4 33, 15.4 33.2z',
  ),
  ink('Kıvrımlar', RED, '10 14.2, 14.4 14.4', '22.4 11.6, 22.2 16.4', '23 26.4, 27 26.6', '34.4 24, 34.4 29'),
];

const ankh = (): TemplatePart[] => [
  ink(
    'Taş ankh',
    ICE,
    // the ring, the arm behind it, the arm in front and the stem
    '17.6 19.6, 16.2 14, 15.7 9, 17.6 5.4, 20.6 4, 23.8 6.4, 26 11.4, 26 16, 23.8 19.4',
    '14.6 8.8, 13 7.2, 11.2 9*, 11.2 13.2*, 16.8 18.6',
    '25 19.8, 31 25*, 31 28*, 28.4 30.4*, 24.6 27',
    '22.8 22.2, 28.4 27.2, 28.4 29.4',
    '17.6 21.4, 17.6 33.2*, 23 38.4*, 24.7 35.8*, 24.7 28.6',
  ),
  ink('Gölge', RED, '19.8 8.6, 22.2 12.2, 21.4 16.8, 19 15.4, 18.2 11.2z', '21.6 24.4, 21.8 34.6', '12.8 11.4, 16 14.8'),
];

const spellbook = (): TemplatePart[] => [
  ink('Kapak', RED, '12.4 13.6, 18.8 7.8', '26.8 7.8, 33.2 13.6', '33.2 21.6, 26.4 28.4', '12.4 21.8, 18.4 28', '6 20.8, 5.6 26.4*, 19.6 40*, 38.6 21.4*, 38.4 18.8'),
  ink('Köşebentler', YELLOW, '19.8 6.8, 22.8 3.8*, 25.8 6.8', '34.2 14.4, 37.4 17.6*, 34.2 20.8', '11.4 14.4, 8.2 17.6*, 11.4 20.8', '19.4 29.2, 22.4 32.2*, 25.4 29.2'),
  ink('Sayfalar', AMBER, '8.2 23.4, 19.2 34.4', '8 26.2, 18.4 36.6'),
  ink('Mühür', AMBER, circ(22.4, 18, 6.3, 45), '19.6 20.8, 18.8 17.4, 21 14.8, 24.4 15.2, 25.6 18, 24 20.6, 21.8 19.4'),
];

const chest = (): TemplatePart[] => [
  ink(
    'Çelik sandık',
    ICE,
    '6 18.6, 6 28.4*, 18.4 39.8*, 38 21.4*, 38 10.6, 35.2 5, 30 3, 23.4 3.4, 8.2 16',
    '11.6 15.8, 25 5.2',
    '20.6 27.2, 25.4 22.8',
    '31.4 17, 35.6 13.2',
  ),
  ink('Kapağın gölgesi', RED, '17.6 17.2, 30.4 6.6', '20 21.8, 33 10.4'),
  ink('Altın kuşak', YELLOW, '8 22.6, 8.6 18.8, 12.2 17.6, 15.4 19.6, 17 24.4, 18.3 29.6, 18.3 37.4', '31.8 5.6, 34 8.6, 35.6 11.4'),
  ink('Kilit', YELLOW, '10.6 26, 11.2 29, 14.4 30.6', '26.8 20, 29.6 18, 30.6 21, 29 24.6, 26.8 24z'),
];

// ---------------------------------------------------------------- weapons

const katana = (): TemplatePart[] => [
  ink('Namlu', ICE, '15.6 28.2, 20 23.4, 26.2 16.6, 31 9.8, 35 4.4, 37.4 3.4, 38 5.8, 35 11.4, 30 20, 24.6 26.6, 19.8 31.4', '19 28, 25 21.8, 30.6 14'),
  ink('Kabza', AMBER, '14.2 29.8, 9.4 34.2', '18 33, 13 37'),
  ink('Topuz', ICE, circ(8.6, 37.4, 2.4, 0)),
];

function halberd(): TemplatePart[] {
  const z = zoom(1.4);
  return [
    ink(
      'Balta başı',
      ICE,
      ...z('34 10, 29.8 12.4, 26.8 15.2, 25.2 14.2, 25.8 12, 28.6 9.8, 32 8.6, 35.4 6.6', '27 17.6, 32 13.4, 36.8 9.4, 41 5.4', '28.2 18.4, 32.4 14.9', '33.8 13.6, 38 12.4'),
    ),
    ink('Sap', RED, ...z('3.4 35.8, 25.4 17.4', '4.2 36.8, 26.4 18.2')),
  ];
}

const kryss = (): TemplatePart[] => [
  ink(
    'Dalgalı namlu',
    ICE,
    jag('13 28.6, 12.8 22.8, 17.6 22.4, 17.8 17.4, 22.8 17, 23.2 12.8, 28 12.2, 29.4 8.8, 32.8 6.8, 36.6 3.4'),
    jag('17 30, 22.8 28, 23.2 22, 28 21.4, 28.6 16.8, 33 16, 33.8 11.8, 37.2 9, 38.2 4.6'),
    '18.4 25.6, 20.4 21.2, 25.4 17.6, 27.4 14.6, 32.6 10.6',
  ),
  ink('Kabza', AMBER, '12 30.2, 8.4 33.2', '15.4 32, 11.8 35.4'),
  ink('Topuz', ICE, circ(8.4, 37, 2.3, 0)),
];

// ---------------------------------------------------------------- characters

/** The mage of the UOGuide portrait: blue hat, brown robe, open book, sparks of the spell. */
function mage(): TemplatePart[] {
  const z = zoom(1.15);
  return [
    ink('Şapka', ICE, ...z('17.3 6.8, 17.2 4.4, 19 2!, 21 3.6, 23 6.4', '15.6 6.8, 16.8 9.9, 20.6 11.7, 25.4 11.2, 28 9.8, 26 7.8, 23.6 7.4')),
    ink('Şerit', YELLOW, ...z('18 8.2, 22 8.4')),
    ink(
      'Cübbe',
      AMBER,
      ...z(
        '16 10.6, 13.4 13.6, 11.6 18, 12 21.6, 14.6 22.6, 15.4 18',
        '15.2 23.6, 14 30, 12.6 36.4, 13.4 40*, 20 39.6, 25.2 38.2*, 25 30, 24.2 24.6, 23.6 18.6',
        '24.4 12.2, 27.6 13, 31.4 15.6, 32.6 17.4',
        '20.4 13.4, 20.4 17.6',
      ),
    ),
    ink('Gölgeler', RED, ...z('17.4 21.6, 22.2 21.6', '17 25, 16 36.4', '20 24.6, 19.4 36.6', '22.6 26, 22.6 35.6')),
    ink('Kitap', RED, ...z('24.4 16.6, 30.4 17')),
    ink('Sayfalar', ICE, ...z('24.6 18.2, 31.4 18.6')),
    ink('Kıvılcımlar', YELLOW, ...z('30 6.6, 31 4', '33.6 12.6, 35.6 11', '34.2 21.4, 35.4 19', '28.6 22.6, 29.4 25.2', '29 32, 30.4 29.6', '9 15.6, 10.6 13.4', '11.6 9.8, 13 7.6', '8.4 7, 9 4.4')),
  ];
}

/** The hooded spirit with bare feet, a lantern and the pack it can no longer open. */
function ghost(): TemplatePart[] {
  const k = 1.3;
  const z = zoom(k);
  return [
    ink(
      'Hayalet',
      ICE,
      ...z(
        '17.7 10.2, 17.8 7, 20 3.6, 22.3 7, 22.5 10.2',
        '16.4 13, 18.6 14, 21.6 14, 23.8 13',
        '17.2 11, 15 11.6, 14.4 15.4, 12 16.6, 9.6 16.4',
        '12 18, 12.8 20.8, 15.2 17.8, 16.2 15.2',
        '23 11, 25.4 11.8, 26.4 15.6, 28.8 17.6',
        '24.2 15.2, 25.4 18.6, 27.2 21.8',
        '16.8 20.2, 23.4 20.2',
        '16.6 22, 15.2 28, 13.6 35.4',
        '23.8 22, 25 27.4, 25.6 30',
        jag('13 37.4, 15.2 36, 17 38.8, 18.8 36.8, 20.6 39.4, 22.4 37, 24.2 39, 26 36.6'),
      ),
      circ(zoomed(k, 20.1), zoomed(k, 8), 0),
    ),
    ink('Kıvrımlar', RED, ...z('18 16.8, 20 17.4, 22.4 16.8', '18.8 22.6, 17.4 34', '21.4 22.6, 21.8 34.4')),
    ink('Fener', GREEN, ...z('28 20.4*, 32.2 20.4*, 32.4 26.6*, 27.8 26.6*z', '28.8 19, 30.1 17.4, 31.4 19')),
    ink('Alev', YELLOW, ...z('30.1 22.2, 30.1 24.8')),
    ink('Çanta', AMBER, ...z('28.4 38, 27.8 33.6, 29.4 31.4, 32.4 32.4, 33 37.6, 30.6 39z', '29.4 34.8, 31.4 34.8')),
  ];
}

// ---------------------------------------------------------------- the eight reagents

const blackPearl = (): TemplatePart[] =>
  [0, 19].flatMap((d) => [
    ink('İnci', ICE, circ(12.5 + d, 12.5 + d, 8.6, 135)),
    ink('Mor parıltı', RED, shift('8 9.2, 11.4 6.8, 15.6 7.2, 18 10.4, 17.6 15.4', d, d), shift('11.6 10.4, 14 11.8, 14 15.4', d, d)),
  ]);

const bloodmoss = (): TemplatePart[] => [
  ink(
    'Yosun',
    RED,
    '8.6 11.2, 5.4 10.8, 3.8 13.4, 5.2 18.4, 10 22.6, 15 27.4, 18.6 31.6',
    '10.4 11.4, 14.6 15, 17.4 19, 21.6 22.6, 25 27.4',
    '7.4 14, 12.4 18.4, 16.6 23, 20.4 27.4, 22.4 31.6',
    '7.4 17.4, 12.6 22, 17.4 27',
  ),
  ink('Kapaklar', AMBER, oval(29.4, 13.3, 4.4, 2.5), oval(35.7, 19.8, 4.4, 2.5)),
  ink('Kavanozlar', RED, '24.6 15.4, 25.2 19, 27.4 21, 30 21', '30.9 21.8, 31.8 25.4, 34 27, 37.4 27, 39.6 25.4, 40.5 21.8'),
];

const garlic = (): TemplatePart[] => [
  ink(
    'Dişler',
    YELLOW,
    '2.6 23.4, 5 20.8, 5.2 16.8, 7.4 14.2, 10 13',
    '6.6 22, 10.2 20.8, 12.8 18.8',
    '8.2 18.6, 8.8 16.4, 11.2 15.4',
    '10 31.2, 12.6 28.4, 12.8 24.8, 15 22, 17.4 20.8',
    '14.4 29.6, 17.8 28.4, 20.6 26.4',
    '15.8 26.4, 16.4 24.2, 18.8 23.2',
    '21.6 20.8, 21.8 18.2, 24.8 17.2, 26.6 19, 24.8 21.4z',
    '27.6 21, 28.6 18.6, 31.4 16.2, 33 18.2, 31.6 21, 29 22.6z',
    '23.6 28.6, 26.4 26.4, 30.4 25.2, 33 26.8, 31.4 29.4, 27.8 30.6, 25 30.4z',
    '34.6 28.6, 36.6 25.8, 38.8 24, 40.6 25.8, 39 28.8, 36.4 30.4z',
  ),
  ink('Saplar', AMBER, '10.6 11.6, 12.6 14, 15.6 17.2', '18.4 19.4, 20.4 22.4, 22.8 25'),
];

const ginseng = (): TemplatePart[] => {
  const root = '5.2 27.4, 7 23.8, 10 19.6, 13.4 17.4, 14.4 14.2, 19.4 10.4, 24.8 5*, 30.4 4.8*, 30.4 9.8, 26 13.8, 20.4 19, 15.4 21.6, 10.6 23.6, 8.6 28.4';
  return [
    ink('Kökler', AMBER, root, shift(root, 10, 10.1)),
    ink('Kılcal kökler', AMBER, '13.4 13.4, 10.4 14.4, 8 17, 6 14.8, 3.4 17.4', '19 20.4, 19.4 24, 16.4 25.4, 13.4 28', '24.6 16, 26.2 20.8', '34.2 26.2, 35.6 30, 38.4 34.6', '28.4 30.8, 30 33, 28.4 35.4, 30.6 38.4'),
    ink('Gölge', RED, '28 7.6, 24.4 11.4, 19.6 15.4', '38 17.7, 34.4 21.5, 29.6 25.5'),
  ];
};

const mandrake = (): TemplatePart[] => [
  ink(
    'Kökler',
    RED,
    '8.4 6.2, 12 6.8, 17 8.6, 21.6 8.8, 23.8 5.6, 26.8 4, 29.6 5.8, 31 9.2, 28.4 13.4, 24.8 17.2',
    '10.4 9.2, 14.4 10.8, 15.6 13.2, 11 16, 5.8 20.4, 3.2 23.8',
    '6 24.2, 9.4 20.8, 13 19.4, 16.6 18.2, 17 22.4, 14.8 25.6, 14 28.6',
    '20.2 18.4, 19.8 23.6',
    '26.4 16.4, 27.8 18.6, 31.4 18.4, 33.4 15.2, 36.4 13.6, 39.2 15.4, 40.6 18.8, 38 23, 34.6 26, 34.6 33.2',
    '24.6 19.6, 22 24.4, 17 27.2, 12.8 32.6',
    '15.8 33.4, 18.6 30, 22.6 28.6, 26 27.4, 26.2 32, 23.8 34.6, 22.2 39',
    '32.4 27, 30 29.6, 28.8 34, 26.2 36.4, 25.4 39.6',
  ),
  ink('Toprak rengi', AMBER, '26.8 7.2, 25 11, 20.6 13.6, 16 16', '36.4 16.8, 34.4 20.6, 30 23.4, 25.6 25'),
];

const nightshade = (): TemplatePart[] => [
  ink(
    'Yapraklar',
    GREEN,
    // the pale blades on the left, then the ones standing up on the right
    '12 6.4, 16.8 6.4, 19.5 9.4, 20 14',
    '13.8 8.4, 16.2 9.2, 17.6 11.8, 17.6 14.8',
    '8 13.4, 12.6 13.4, 16 15.4, 16.6 19.4',
    '10.4 15.6, 13.4 17, 14.4 20.4, 14.6 23.6, 18.4 25, 21.4 22.4, 22 17.6',
    '24.6 3.4, 25.2 10.6',
    '32.4 3.6, 30.6 7, 30 12.4',
    '38.8 10.6, 36.8 14.2, 36.4 22.6',
    // the stem in the middle and the big hanging leaves
    '27.4 9, 28.4 14, 28 21',
    '26.6 26.6, 25.2 30, 26.8 35.4!, 29 30, 28.4 24.6',
    '19.8 26.6, 20.6 30.6, 23.6 32.4, 23.4 27.4',
    '31.2 23, 33.2 25.2, 34.8 29',
  ),
  ink('Çiçekler', ICE, ...[[28, 5.4], [22.2, 9.2], [33, 8.6], [34.6, 12.6], [25.4, 14], [31, 15.6], [19.2, 17.8], [39.6, 16.6], [33, 20.4], [25.2, 23.8]].map(([x, y]) => dot(x, y))),
  ink('Kökler', AMBER, '13.6 25.2, 9.8 25, 5.8 25.2, 3 28.4', '11.2 26.4, 10.4 31', '20.4 32, 16.8 32.2, 12.4 32.2, 9.6 35.4', '17.6 33.4, 17.4 36.8, 15 39.2', '18.8 33.6, 22 36.2'),
];

const spidersSilk = (): TemplatePart[] => [
  ink('Kozalar', ICE, '16 4.6, 24.6 6.6, 31 14.4, 30.4 21.6, 24.4 27, 14 26.4, 9 21.8, 3.8 16.8, 4.6 12.4, 10 7.4z', '32.4 16.6, 35.4 17.4, 40.6 24, 40.6 31.8, 36.6 36.6, 28 37.2, 20.6 33.4, 15.8 28.4'),
  ink('İplikler', ICE, '8 13.4, 13 18, 18.4 23', '13 9.4, 18.6 14.4, 24.6 20.4', '19 8.6, 23.6 12.4, 27.4 17', '32.4 20.6, 37 26.6', '28 26.4, 34.4 33', '21.4 30, 28.4 33.6'),
];

const sulfurousAsh = (): TemplatePart[] => [
  ink('Kül', YELLOW, '6.8 25, 4 23, 5.4 18.2, 8 16, 10.6 14.6, 13.6 16.8, 14.8 20', '9.8 28.6, 11.6 25, 14.4 22.6, 17 21, 19.8 22.8, 21 26.6, 23.8 29.2, 20.4 31, 13.4 31.2z'),
  ink('Gölge', RED, '8 19.4, 9.6 23.4', '14.6 25.6, 16.6 28.8'),
  ink('Kapaklar', AMBER, oval(29.4, 13.4, 4.4, 2.5), oval(35.7, 19.6, 4.4, 2.5)),
  ink('Kavanozlar', YELLOW, '24.6 15.5, 25.2 19.4, 27.4 21.2, 30 21.2', '30.9 21.6, 31.6 25.4, 34 27.4, 37.4 27.4, 39.8 25.4, 40.5 21.6'),
];

const item = (id: string, name: string, emoji: string, tip: string, parts: TemplatePart[]): NeonTemplate => ({ id: `uo-${id}`, name, emoji, tip, parts });

export const UO_ITEMS: NeonTemplate[] = [
  item('cage', 'Cage', '⛓️', 'Demir parmaklıklı hapishane arabası', cage()),
  item('heal-potion', 'Heal Potion', '🧪', 'Sarı şifa iksiri', healPotion()),
  item('potion-shelf', 'Potion rafı', '⚗️', 'Heal, Cure, Refresh, Agility, Poison', potionShelf()),
  item('keg', 'Potion Keg', '🛢️', 'Musluklu iksir fıçısı', keg()),
  item('bandage', 'Bandage', '🩹', 'Çantadaki iki parça sargı bezi', bandage()),
  item('ankh', 'Ankh', '☥', 'Ölünce ilk koşulan yer', ankh()),
  item('spellbook', 'Spellbook', '📖', 'Kırmızı kapaklı büyü kitabı', spellbook()),
  item('chest', 'Treasure Chest', '💰', 'Altın kuşaklı çelik sandık', chest()),
  item('katana', 'Katana', '⚔️', 'Çapraz duran katana', katana()),
  item('halberd', 'Halberd', '🪓', 'Kırmızı saplı baltalı mızrak', halberd()),
  item('kryss', 'Kryss', '🗡️', 'Basamak basamak dalgalı hançer', kryss()),
  item('mage', 'Mage', '🧙', 'Mavi şapka, cübbe, açık kitap', mage()),
  item('ghost', 'Ghost', '👻', 'Fenerli, kapüşonlu hayalet', ghost()),
];

export const UO_REAGENTS: NeonTemplate[] = [
  item('black-pearl', 'Black Pearl', '🫧', 'Mor ışıltılı iki kara inci', blackPearl()),
  item('bloodmoss', 'Bloodmoss', '🌿', 'Kan yosunu ve iki kavanoz', bloodmoss()),
  item('garlic', 'Garlic', '🧄', 'İki baş, dört diş sarımsak', garlic()),
  item('ginseng', 'Ginseng', '🫚', 'İki ginseng kökü', ginseng()),
  item('mandrake-root', 'Mandrake Root', '🌱', 'Çatallı iki adamotu kökü', mandrake()),
  item('nightshade', 'Nightshade', '🌸', 'Mor çiçekli, köküyle sökülmüş itüzümü', nightshade()),
  item('spiders-silk', 'Spider’s Silk', '🕸️', 'Üst üste iki ipek koza', spidersSilk()),
  item('sulfurous-ash', 'Sulfurous Ash', '🌋', 'İki yığın kül, iki kavanoz', sulfurousAsh()),
];
