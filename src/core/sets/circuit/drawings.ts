/**
 * "Devre Pazarı", an electronics bazaar in neon, all original drawings: the parts follow the standard
 * schematic symbols, the tiles the traditional mahjong set, and the gadgets and the people of the
 * workshop were made up for this set.
 */
import type { NeonTemplate, TemplatePart } from '../../templates';
import { AMBER, GREEN, ICE, RED, YELLOW, circ, dot, ink, jag, maker, mirrored, shift } from '../kit';
import { word } from '../letters';

// ---------------------------------------------------------------- parts

/** The sign over the bazaar: a market awning, the stall under it is a chip standing on its pins. */
const stall = (): TemplatePart[] => [
  ink('Tente', RED, '-4.6 12.6, 0.6 3*, 43.4 3*, 48.6 12.6', ...[0, 1, 2, 3, 4, 5].map((i) => shift('0.3 0, 1.6 2.8, 4.43 4, 7.3 2.8, 8.57 0', -4.6 + 8.867 * i, 13.4))),
  ink('Çizgiler', YELLOW, '8.2 4.4, 4.5 12', '15.1 4.4, 13.2 12', '22 4.4, 22 12', '28.9 4.4, 30.8 12', '35.8 4.4, 39.5 12'),
  ink('Çip', ICE, '46 36.4*, -2 36.4*, -2 20.6*, 46 20.6*z'),
  ink('Yazı', AMBER, ...word('DEVRE', 22, 24.7, 3.4, 1.1)),
  ink('Yollar', GREEN, '3 37.6, 3 41*, -1 45*, -8 45', '12.5 37.6, 12.5 45', '22 37.6, 22 45', '31.5 37.6, 31.5 45', '41 37.6, 41 41*, 45 45*, 52 45'),
];

/** A chip in a good mood; its tracks run off to all sides. */
const happyChip = (): TemplatePart[] => [
  ink('Gövde', ICE, '33 33*, 11 33*, 11 11*, 33 11*z'),
  ink('Yüz', AMBER, dot(17.4, 18.6), dot(26.6, 18.6), '15.6 24, 18.4 27, 22 28.2, 25.6 27, 28.4 24'),
  ink(
    'Yollar',
    GREEN,
    ...[0, 90, 180, 270].flatMap((deg) => ['16 10, 16 6*, 11 1', '22 10, 22 0', '28 10, 28 6*, 33 1'].map((p) => shift(shift(p, -22, -22), 22, 22, 1, deg))),
  ),
];

const timer = (): TemplatePart[] => [
  ink('Gövde', ICE, '36 28*, 5 28*, 5 23.4!, 7.8 20.5, 5 17.6!, 5 13*, 39 13*, 39 28*z'),
  ink('Bacaklar', ICE, ...[10, 18, 26, 34].flatMap((x) => [`${x} 11.8, ${x} 7.4`, `${x} 29.2, ${x} 33.6`])),
  ink('555', AMBER, ...word('555', 23.4, 16.6, 2.8, 1.1)),
  ink('Kare dalga', GREEN, '1 42*, 7 42*, 7 37*, 13 37*, 13 42*, 19 42*, 19 37*, 25 37*, 25 42*, 31 42*, 31 37*, 37 37*, 37 42*, 43 42'),
];

/** A signal wire with one pulse in it, 11 units long. */
const pulse = (x: number, y: number) => shift('0 0, 3 0*, 3 -4*, 7 -4*, 7 0*, 11 0', x, y);
const and = (): TemplatePart[] => [
  ink('Kapı', ICE, '11 26*, 11 4*, 21 4, 28.8 7.2, 32 15, 28.8 22.8, 21 26z'),
  ink('Girişler', GREEN, pulse(-1.2, 11.4), pulse(-1.2, 22.4)),
  ink('Çıkış', RED, pulse(33.2, 17)),
  ink('Yazı', AMBER, ...word('VE', 22, 33, 3, 1.15)),
];
/** The two long flanks of an OR gate, from the back to the tip. */
const FLANKS = ['10 4, 17.4 4.4, 26 8, 33.4 15', '10 26, 17.4 25.6, 26 22, 33.4 15'];
const BACK = '10 4, 12.8 9.4, 13.8 15, 12.8 20.6, 10 26';
const or = (): TemplatePart[] => [
  ink('Kapı', ICE, ...FLANKS, BACK),
  ink('Girişler', GREEN, pulse(0.8, 11.4), '1 21, 11.6 21'),
  ink('Çıkış', RED, pulse(34.6, 17)),
  ink('Yazı', AMBER, ...word('VEYA', 22, 33, 2.6, 1.1)),
];
const xor = (): TemplatePart[] => [
  ink('Kapı', ICE, ...FLANKS.map((p) => shift(p, 1.4, 0)), shift(BACK, 1.4, 0), shift(BACK, -1.4, 0)),
  ink('Girişler', GREEN, pulse(-0.8, 11.4), pulse(-0.8, 22.4)),
  ink('Çıkış', RED, '36 15, 46.4 15'),
  ink('Yazı', AMBER, ...word('YA DA', 22, 33, 2.4, 1.1)),
];
const not = (): TemplatePart[] => [
  ink('Kapı', ICE, '10 3.6*, 10 26.4*, 30.4 15*z', circ(33.6, 15, 2)),
  ink('Giriş', GREEN, pulse(-2.2, 17)),
  ink('Çıkış', RED, '37 13, 39.4 13*, 39.4 17*, 43.4 17*, 43.4 13*, 47 13'),
  ink('Yazı', AMBER, ...word('DEĞİL', 22, 34.4, 2.9, 1)),
];

const opAmp = (): TemplatePart[] => [
  ink('Kuvvetlendirici', ICE, '10 8*, 10 40*, 38 24*z'),
  ink('Eksi ve artı', RED, '13 16.6, 19 16.6', '12.8 29.6, 21.4 29.6', '17.1 25.3, 17.1 33.9'),
  ink('Yollar', GREEN, '-1 16.6, 9 16.6', '-1 29.6, 9 29.6', '39.2 24, 46 24'),
  ink('Geri besleme', AMBER, '4 15.6, 4 2.6*, 13.8 2.6', '30.2 2.6, 42 2.6*, 42 23', '29 5*, 15 5*, 15 0.2*, 29 0.2*z'),
];

const led = (): TemplatePart[] => [
  ink('Mercek', RED, '14 25.6, 14 14, 16.4 8, 22 5.4, 27.6 8, 30 14, 30 25.6', '32.4 30.4*, 11.6 30.4*, 11.6 26.8*, 32.4 26.8*z'),
  ink('İç tel', AMBER, '18.6 25.6, 18.6 17.4*, 16.2 12.6', '25 25.6, 25 14.4*, 20 11'),
  ink('Bacaklar', ICE, '19 31.6, 19 43', '25 31.6, 25 36*, 27.6 38.6*, 27.6 43'),
  ink('Işık', YELLOW, '22 2, 22 -3', '10.6 6, 6.8 2.2', '33.4 6, 37.2 2.2', '9.4 16, 4 16', '34.6 16, 40 16'),
];

const transistor = (): TemplatePart[] => [
  ink('Kılıf', ICE, circ(22, 22, 15, 200)),
  ink('Tel', AMBER, '16.6 12.6, 16.6 31.4', '-1 22, 15.6 22', '17.8 18, 28 11*, 28 -1', '17.8 26, 28 33*, 28 45'),
  ink('Ok', RED, '25.9 30.2, 24.7 26.2', '24.2 32.8, 20 32.6'),
];

/** The part with its colour code, its symbol below. */
const resistor = (): TemplatePart[] => [
  ink('Gövde', AMBER, '30 24, 14 24, 10.6 26, 5.6 26, 2 22, 2 9, 5.6 5, 10.6 5, 14 7, 30 7, 33.4 5, 38.4 5, 42 9, 42 22, 38.4 26, 33.4 26z'),
  ink('Teller', ICE, '-7 15.5, 1 15.5', '43 15.5, 51 15.5'),
  ink('1. bant', GREEN, '8 6.6, 8 24.4'),
  ink('2. bant', ICE, '15.6 8.4, 15.6 22.6'),
  ink('3. bant', RED, '22 8.4, 22 22.6'),
  ink('Tolerans', YELLOW, '36 6.6, 36 24.4'),
  ink('Simge', ICE, jag('-5 37, 6 37, 9 31.6, 14.2 42.4, 19.4 31.6, 24.6 42.4, 29.8 31.6, 35 42.4, 38 37, 49 37')),
];

/** Two digits leaning like the ones in an old clock radio. */
const sevenSegment = (): TemplatePart[] => {
  const seg: Record<string, string> = { a: '2 0, 9 0', b: '10 1, 10 9.4', c: '10 11.4, 10 19.8', d: '2 20.8, 9 20.8', e: '1 11.4, 1 19.8', f: '1 1, 1 9.4', g: '2 10.4, 9 10.4' };
  const digit = (on: string, x: number) => [...on].map((s) => shift(seg[s], x, 11.6));
  return [
    ink('Çerçeve', ICE, '42 38*, 2 38*, 2 6*, 42 6*z'),
    ink('Rakamlar', RED, ...digit('fgbc', 6.4), ...digit('abged', 23.4)),
    ink('Nokta', RED, dot(38, 32.4)),
    ink('Bacaklar', AMBER, ...[7, 14.5, 22, 29.5, 37].flatMap((x) => [`${x} 39.2, ${x} 43`, `${x} 4.8, ${x} 1`])),
  ];
};

// ---------------------------------------------------------------- gadgets

/** A robot arm that sweetens your tea: the lump of sugar is on its way into the tulip glass. */
const teaRobot = (): TemplatePart[] => [
  ink('Robot kol', ICE, '1.4 42, 3 37.4*, 13 37.4*, 14.6 42', '5.8 29.4, 9 15.6', '9.4 30, 12.4 16.4', '15.4 8.8, 27.4 5.2', '16.2 12, 28 8.4'),
  ink('Eklemler', AMBER, circ(7.4, 33, 2.5), circ(12, 12, 2.7), circ(31, 6.4, 2.3)),
  ink('Kıskaç', ICE, '28.2 9.8, 25.6 13.4, 26.6 19', '33.8 9.8, 36.4 13.4, 35.4 19'),
  ink('Şeker', YELLOW, '33.6 20.4*, 28.4 20.4*, 28.4 15.2*, 33.6 15.2*z'),
  ink('Bardak', ICE, '24.8 24, 26 28.2, 28.2 31.4, 26.8 35.4, 28 39.4, 31 40.4, 34 39.4, 35.2 35.4, 33.8 31.4, 36 28.2, 37.2 24', '22.4 42.6, 39.6 42.6'),
  ink('Çay', RED, '27.2 27, 34.8 27', '29 37.2, 33 37.2'),
  ink('Buhar', AMBER, '21.6 26, 20.4 22.6, 22.6 19.4, 21.4 16', '40.4 26, 39.2 22.6, 41.4 19.4, 40.2 16'),
];

/** The beckoning cat of every shop counter, this one runs on five volts. */
const luckyCat = (): TemplatePart[] => [
  ink('Kedi', ICE, '24 21.4, 16 21.4, 11.6 19, 9.6 14.6, 10.2 9.4, 10 2.4!, 15.6 5.8, 20 5.2, 24.4 5.8, 30 2.4!, 29.8 9.4, 30.4 14.6, 28.4 19z'),
  ink('Gövde', ICE, '12.6 24.4, 9 30, 8 36.4, 10 41.6, 15 43.4, 27.6 43.4, 32.4 41.4, 34 36.6, 33.2 31, 35 26.6, 38 20.6, 38.8 12.6, 38 8.6, 35.2 7.2, 32.6 9.2, 32.4 14, 31.6 19.4, 28.8 24'),
  ink('Gözler', AMBER, '13 13.4, 15.2 11.2, 17.4 13.4', '22.6 13.4, 24.8 11.2, 27 13.4'),
  ink('Ağız', RED, '16.8 16.4, 18.4 17.8, 20 16.6, 21.6 17.8, 23.2 16.4'),
  ink('Tasma', RED, '13.8 23.8, 17.2 25.2', '22.8 25.2, 26.4 23.8'),
  ink('Çan', YELLOW, dot(20, 25.8)),
  ink('Künye', YELLOW, '27 41.6, 15 41.6, 11.4 38, 11.4 33, 15 29.4, 27 29.4, 30.6 33, 30.6 38z'),
  ink('5V', RED, ...word('5V', 21, 32, 1.8, 1)),
];

const scope = (): TemplatePart[] => [
  ink('Kasa', ICE, '44 34*, 0 34*, 0 6*, 44 6*z', '9 5, 9 1*, 35 1*, 35 5'),
  ink('Ekran', GREEN, '28 30.4*, 3.6 30.4*, 3.6 9.6*, 28 9.6*z'),
  ink('Dalga', GREEN, '5.4 20, 7.6 14.4, 10.2 12.6, 12.8 16, 15.8 24, 18.4 27.4, 21 25.6, 23.4 20, 26.2 14'),
  ink('Düğmeler', AMBER, circ(36, 13, 2.8), circ(36, 21.6, 2.8)),
  ink('Tuşlar', YELLOW, '32.4 27.4, 39.6 27.4', '32.4 30.2, 39.6 30.2'),
  ink('Prob', RED, '38 35.4, 38 39, 34.6 42, 29 41.4, 24 39, 18.6 39.4, 14 42.2', '12.6 43, 6.6 46'),
];

/** Overnight delivery, straight from the bazaar. */
const drone = (): TemplatePart[] => [
  ink('Gövde', ICE, '26.6 19.6, 17.4 19.6, 13.6 16.4, 16.4 12.2, 22 11, 27.6 12.2, 30.4 16.4z'),
  ink('Kollar', ICE, '12.6 14.4, 5 11*, 5 6.6', '31.4 14.4, 39 11*, 39 6.6'),
  ink('Göz', RED, circ(22, 15.4, 1.6)),
  ink('Pervaneler', AMBER, '-3 5.4, 13 5.4', '31 5.4, 47 5.4'),
  ink('Rüzgâr', YELLOW, '-0.6 2.6, 5 1.4, 10.6 2.6', '33.4 2.6, 39 1.4, 44.6 2.6'),
  ink('İpler', ICE, '17.6 20.8, 14 27', '26.4 20.8, 30 27'),
  ink('Koli', AMBER, '32 43*, 12 43*, 12 28.2*, 32 28.2*z'),
  ink('Bant', RED, '19 29.4, 19 35.4*, 25 35.4*, 25 29.4', '15 39.6, 21 39.6'),
  ink('Hız', GREEN, '-1 30, 7 30', '1.6 34.6, 7.6 34.6', '-1 39.2, 7 39.2'),
];

const handheld = (): TemplatePart[] => [
  ink('Gövde', ICE, '29 33, 15 33, 9.4 36.4, 3.4 38, -0.6 34, -1.4 25, 0 14, 3.6 8.4, 10 7, 34 7, 40.4 8.4, 44 14, 45.4 25, 44.6 34, 40.6 38, 34.6 36.4z'),
  ink('Ekran', AMBER, '32 28.6*, 12 28.6*, 12 11*, 32 11*z'),
  ink('Can', RED, '22 25!, 16.6 20.4, 15.6 16.6, 18.4 14.4, 22 17!, 25.6 14.4, 28.4 16.6, 27.4 20.4z'),
  ink('Yön tuşu', GREEN, '6.6 25.6*, 4 25.6*, 4 22.8*, 1.2 22.8*, 1.2 20.2*, 4 20.2*, 4 17.4*, 6.6 17.4*, 6.6 20.2*, 9.4 20.2*, 9.4 22.8*, 6.6 22.8*z'),
  ink('Tuşlar', YELLOW, circ(39.6, 17, 1.8), circ(36.4, 24.6, 1.8)),
  ink('Omuz', RED, '4 5.4, 7 3.6, 13 3.6', '40 5.4, 37 3.6, 31 3.6'),
];

/** Tells your phone when it is thirsty. */
const smartPot = (): TemplatePart[] => [
  ink('Saksı', AMBER, '33 28.6*, 9 28.6*, 9 24.2*, 33 24.2*z', '11.4 29.8, 13.8 43.4*, 28.2 43.4*, 30.6 29.8'),
  ink('Yüz', ICE, dot(17.2, 33.8), dot(24.8, 33.8), '17.6 38, 21 39.9, 24.4 38'),
  ink('Gövde ve yapraklar', GREEN, '21 23, 21.4 16, 21 9.6', '19.8 19, 13 18.4, 8.4 14, 7.4 7.6!, 14 8.6, 18.6 13z', '23.6 13.6, 29.4 12.6, 33.6 8, 34.2 1.6!, 28 2.8, 23.8 7.6z'),
  ink('Sensör', ICE, '30.6 23, 30.6 17.6'),
  ink('Sinyal', YELLOW, '34.6 13.8, 36.2 17, 34.6 20.2', '37.6 11, 40.2 17, 37.6 23'),
  ink('Su', ICE, '4.4 28, 1.6 28, -0.6 25, 3 18.4!, 6.6 25z'),
];

/** Dough in on top, warm rings out below. */
const simitMachine = (): TemplatePart[] => [
  ink('Makine', ICE, '39 14.6*, 5 14.6*, 5 -1.6*, 39 -1.6*z', '16.4 15.8, 19.4 20.4*, 24.6 20.4*, 27.6 15.8'),
  ink('Yazı', RED, ...word('SİMİT', 22, 4.8, 2.6, 1)),
  ink('Simitler', AMBER, ...[11, 22, 33].flatMap((x) => [circ(x, 28.4, 4.6), circ(x, 28.4, 1.8)])),
  ink('Isı', YELLOW, '9 16.6, 10 18.6, 8.6 20.4, 9.6 22.4', '35 16.6, 34 18.6, 35.4 20.4, 34.4 22.4'),
  ink('Bant', ICE, '1.4 34.8, 42.6 34.8'),
  ink('Silindirler', ICE, ...[6, 16.6, 27.4, 38].map((x) => circ(x, 38.4, 2.4))),
];

const trafficLight = (): TemplatePart[] => [
  ink('Gövde', ICE, '32 34.6*, 12 34.6*, 12 -1*, 32 -1*z', '19.4 35.8, 19.4 44', '24.6 35.8, 24.6 44'),
  ink('Siperler', ICE, ...[1, 12.4, 23.8].flatMap((y) => [`10.8 ${y}, 5 ${y}*, 10.8 ${y + 6}`, `33.2 ${y}, 39 ${y}*, 33.2 ${y + 6}`])),
  ink('Dur', RED, circ(22, 5.4, 4.5), circ(22, 5.4, 2.1)),
  ink('Bekle', AMBER, circ(22, 16.8, 4.5)),
  ink('Geç', GREEN, circ(22, 28.2, 4.5)),
];

const usbFan = (): TemplatePart[] => [
  ink('Kafes', ICE, circ(20, 15.6, 15.2)),
  ink('Göbek', RED, circ(20, 15.6, 2)),
  ink('Kanatlar', AMBER, ...[0, 120, 240].map((deg) => shift('-0.4 -3.6, -5.2 -7, -5.4 -11, -1 -13.2, 4.6 -12, 4.8 -8.6, 1.6 -4', 20, 15.6, 1, deg))),
  ink('Ayak', ICE, '18 32, 18 37.4', '22 32, 22 37.4', '30 43*, 10 43*, 12 38.6*, 28 38.6*z'),
  ink('Kablo', GREEN, '31 41.6, 36 41.6, 39.4 38, 39.4 31.4'),
  ink('USB', YELLOW, '42 30*, 36.8 30*, 36.8 24*, 42 24*z', '38 22.8, 38 18.8*, 40.8 18.8*, 40.8 22.8'),
];

// ---------------------------------------------------------------- mahjong tiles

/** A tile lying on the table: its face and, below, the edge of its back. */
const tile = (...print: TemplatePart[]): TemplatePart[] => [
  ink('Taş', AMBER, '37 38*, 7 38*, 7 0*, 37 0*z', '7 39.2, 7 43.4*, 37 43.4*, 37 39.2'),
  ...print,
];
const redDragon = () => tile(ink('中', RED, '12 12.4*, 32 12.4*, 32 24.4*, 12 24.4*z', '22 4, 22 34.6'));
const greenDragon = () =>
  tile(
    ink(
      '發',
      GREEN,
      // 癶
      '12 4.6, 19.4 4.6*, 16.8 9.8, 10 14.8',
      '10.6 7.8, 13.6 10',
      '22.8 3.6, 25.4 8.6, 29 12, 34.4 14.6',
      '31 3.6, 27.2 7',
      '34.4 7.6, 30.4 10.8',
      // 弓
      '11 17.6, 19.4 17.6*, 19.4 22.2*, 11 22.2*, 11 26.6*, 19.8 26.6*, 19.4 31.4, 17.6 34.4, 14 34.6',
      // 殳
      '22.2 24.4, 23.8 21.6, 24 17.2*, 30.6 17.2*, 30.8 21.2, 34.4 22',
      '22.6 26.4, 32 26.4*, 28.4 31, 21.8 34.8',
      '22.8 28.4, 28 32.2, 34.6 35.2',
    ),
  );
/** The blank tile: in many sets a framed window of nothing. */
const whiteDragon = () =>
  tile(
    ink('Çerçeve', ICE, '33.4 34.4*, 10.6 34.4*, 10.6 3.6*, 33.4 3.6*z', '27 28*, 17 28*, 17 10*, 27 10*z'),
    ink('Köşeler', ICE, '11.8 4.8, 15.8 8.8', '32.2 4.8, 28.2 8.8', '11.8 33.2, 15.8 29.2', '32.2 33.2, 28.2 29.2'),
  );
const sevenWan = () =>
  tile(
    ink('七', ICE, '11.4 8, 32.6 5.2', '20.6 2, 20.6 11.4*, 31.4 11.4*, 31.4 8.2'),
    ink(
      '萬',
      RED,
      '10.6 16.6, 33.4 16.6',
      '16.4 13.8, 16.4 18.8',
      '27.6 13.8, 27.6 18.8',
      '29.8 27.4*, 14.2 27.4*, 14.2 20.4*, 29.8 20.4*z',
      '15.4 23.9, 28.6 23.9',
      '22 21.6, 22 32.4',
      '11.2 36.2, 11.2 29.8*, 32.8 29.8*, 32.8 36*, 29.8 36.4',
      '15.4 34.6, 25.4 33',
      '25 31.8, 27.6 35.4',
    ),
  );
const eastWind = () =>
  tile(
    ink('東', ICE, '11 8, 33 8', '22 3, 22 35', '14.6 23.4*, 14.6 12.6*, 29.4 12.6*, 29.4 23.4*z', '15.8 18, 28.2 18', '20.4 25.2, 16.4 30, 9.8 34', '23.6 25.2, 27.6 30, 34.2 34'),
  );
const coin = (x: number, y: number) => [circ(x, y, 5.6), circ(x, y, 2.6)];
const threeCoins = () => tile(ink('Mavi daire', ICE, ...coin(14.8, 7.8)), ink('Kırmızı daire', RED, ...coin(22, 19)), ink('Yeşil daire', GREEN, ...coin(29.2, 30.2)));
/** One stick of bamboo, 15 units tall, with its knot in the middle. */
const stick = (x: number, y: number) => shift('1.9 15*, -1.9 15*, -1.9 9.8, -1.2 7.5, -1.9 5.2, -1.9 0*, 1.9 0*, 1.9 5.2, 1.2 7.5, 1.9 9.8z', x, y);
const sixBamboo = () =>
  tile(ink('Yeşil bambular', GREEN, ...[13.6, 22, 30.4].map((x) => stick(x, 2.8))), ink('Kırmızı bambular', RED, ...[13.6, 22, 30.4].map((x) => stick(x, 20.2))));
/** The one of bamboos is a bird in every set; this one sits on its stick. */
const bird = () =>
  tile(
    ink('Kuş', GREEN, '13.6 12.6, 13.4 9, 16 6, 19.8 6, 22 9, 22.6 13, 26.4 17.4, 28.6 22.6', '13.4 14, 12.6 18.4, 14.6 23.4, 19 26.2, 24.4 25.8'),
    ink('Göz', YELLOW, dot(17.6, 10)),
    ink('Gaga ve kanat', RED, '12.2 8, 8.4 10.6*, 12.2 12.8', '24.2 21.8, 19 21.4, 16.4 16.6, 20.6 17z'),
    ink('Kuyruk', ICE, '29 23.8, 32.4 29.4, 33 35', '26.6 25, 29.4 30, 30 35.4', '24.2 27.2, 26.4 31.4, 26.8 35.6'),
    ink('Bambu', GREEN, '16.6 27.2, 16.6 33', '20.6 27.6, 20.6 33', '10 34.6, 24.4 34.6'),
  );
/** Blossom with five round petals, r units from its middle to the tip of a petal; the strip is cut where two meet. */
const blossom = (x: number, y: number, r: number): string[] =>
  [0, 72, 144, 216, 288].map((deg) =>
    shift(`${-0.36 * r} ${-0.5 * r}, ${-0.45 * r} ${-0.66 * r}, ${-0.3 * r} ${-0.92 * r}, 0 ${-r}, ${0.3 * r} ${-0.92 * r}, ${0.45 * r} ${-0.66 * r}, ${0.36 * r} ${-0.5 * r}`, x, y, 1, deg),
  );
const plumBlossom = () =>
  tile(
    ink('Çiçekler', RED, ...blossom(17.4, 11.6, 7.8), ...blossom(27.6, 24.6, 6.8)),
    ink('Tozluk', YELLOW, dot(17.4, 11.6), dot(27.6, 24.6)),
    ink('Dal', GREEN, '10.4 35.4, 13.8 31, 14.8 26, 13.8 21', '16 30.4, 19.4 28.4', '18.4 35, 24.4 34.6, 28.6 33'),
    ink('Tomurcuk', RED, dot(31, 9)),
    ink('Tomurcuğun sapı', GREEN, '30.4 11.6, 28.6 15.8'),
  );
const die = (x: number, y: number, deg: number, pips: [number, number][]) => ({
  body: shift('8.4 8.4*, -8.4 8.4*, -8.4 -8.4*, 8.4 -8.4*z', x, y, 1, deg),
  pips: pips.map(([a, b]) => {
    const [px, py] = shift(`${a} ${b}`, x, y, 1, deg).split(' ').map(Number);
    return dot(px, py);
  }),
});
const dice = (): TemplatePart[] => {
  const five = die(12, 29, -14, [[-4.4, -4.4], [4.4, -4.4], [0, 0], [-4.4, 4.4], [4.4, 4.4]]);
  const three = die(32, 14.6, 16, [[-4.4, -4.4], [0, 0], [4.4, 4.4]]);
  return [
    ink('Zarlar', ICE, five.body, three.body),
    ink('Noktalar', RED, ...five.pips, ...three.pips),
    ink('Hareket', YELLOW, '18.4 5.4, 14 8', '19 11, 13.4 13', '26 33, 31.4 31.4', '26.6 38, 31 38'),
  ];
};

// ---------------------------------------------------------------- the workshop

/** Iron, solder and board at the moment the joint flows. */
const solderingIron = (): TemplatePart[] => {
  const at = (p: string) => shift(p, 10.4, 33.6, 1, -42);
  return [
    ink('Uç', ICE, at('12 -1.8, 5 -1.6, 0.6 0!, 5 1.6, 12 1.8'), at('13.4 -3.2*, 16.8 -3.2*, 16.8 3.2*, 13.4 3.2*z')),
    ink('Sap', AMBER, at('18.4 0, 18.4 -2.4*, 22 -3.6, 33 -3, 37.4 -1.8*, 37.4 1.8*, 33 3, 22 3.6, 18.4 2.4*z'), at('24 0, 32 0')),
    ink('Kablo', RED, '39.4 7.4, 42.4 5.6, 45 8.4, 44 13, 45.4 17'),
    ink('Lehim', YELLOW, '3.4 39.6, 5.4 36.8, 8.6 35.8', '12.2 35.8, 15.4 36.8, 17.4 39.6', '33 32.2, 27.6 29.6, 21.6 30.2, 15.8 33.8'),
    ink('Kart', GREEN, '-4 40.8, 30 40.8', '-4 43.4, 30 43.4'),
    ink('Duman', ICE, '9.4 26, 7.4 22, 10 17.6, 7.8 13, 10 8.6'),
    ink('Makara', ICE, circ(38.6, 37, 6), circ(38.6, 37, 2)),
  ];
};

const datasheet = (): TemplatePart[] => [
  ink('Sayfa', ICE, '38 44*, 6 44*, 6 0*, 28.6 0*, 38 9.4*z', '28.4 1.4, 28.4 9.6*, 36.6 9.6'),
  ink('Etiket', RED, ...word('PDF', 17, 3.8, 1.8, 1)),
  ink('Çip', AMBER, '29 31.6*, 15 31.6*, 15 16*, 29 16*z', ...[18.8, 23.8, 28.8].flatMap((y) => [`13.8 ${y}, 9.4 ${y}`, `30.2 ${y}, 34.6 ${y}`])),
  ink('1 numaralı bacak', YELLOW, dot(18.6, 19.6)),
  ink('Metin', ICE, '10 36, 34 36', '10 39.6, 28 39.6'),
];

const newOrder = (): TemplatePart[] => [
  ink('Zarf', ICE, '35 9*, 1 9*, 1 37*, 43 37*, 43 16.6', '2.6 11.4, 22 26.4*, 38 14', '2.8 35, 14.4 24', '41.2 35, 29.6 24'),
  ink('Bildirim', RED, circ(42, 8.6, 5.6)),
  ink('Bir', YELLOW, '40.4 7.2, 42.6 5.4*, 42.6 11.8'),
  ink('Hız', GREEN, '-8 15, -1.4 15', '-5.6 20.6, -1.4 20.6', '-8 26.2, -1.4 26.2', '-5.6 31.8, -1.4 31.8'),
];

/** Two cats on a shelf made of circuit board, their tails hang down and make a heart. */
const cats = (): TemplatePart[] => {
  const cat = '5.4 25.8, 4.2 21.4, 6.2 16.8, 8.8 13.8, 6.8 10.6, 7 6.6, 6.8 0.4!, 11 3.6, 14.6 3.6, 18.8 0.4!, 18.6 6.6, 18.8 10.6, 16.8 13.8, 19.6 17, 21.4 21.4, 20.2 25.8';
  const tail = '22.2 33.4, 19.4 29.6, 15 29, 11.4 32, 12.6 37.6, 22.2 45';
  return [
    ink('Mavi kedi', ICE, cat, tail),
    ink('Tekir', AMBER, mirrored(cat, 23), mirrored(tail, 23)),
    ink('Tekirin çizgileri', RED, '27.6 19, 31.6 18.6', '27.2 22.4, 31.6 22', '40.8 22.4, 36.4 22', '31.4 5.4, 31.4 9.4', '35 5.4, 35 9.4'),
    ink('Kart raf', GREEN, '-2 27.2, 48 27.2'),
  ];
};

const multimeter = (): TemplatePart[] => {
  const probe = ['17.6 39.4, 16.4 43, 11 44.8, 5.6 42.6, 4 37.6, 4 31.4', '5.9 30*, 2.1 30*, 2.6 18*, 5.4 18*z'];
  return [
    ink('Gövde', AMBER, '33 38*, 11 38*, 11 -1*, 33 -1*z'),
    ink('Ekran', ICE, '30.4 13*, 13.6 13*, 13.6 1.8*, 30.4 1.8*z'),
    ink('Değer', GREEN, ...word('5V', 22, 3.9, 1.8, 1)),
    ink('Kadran', ICE, circ(22, 22.2, 6)),
    ink('İbre', RED, '24.2 25.2, 19.6 19'),
    ink('Kırmızı prob', RED, circ(17.4, 33, 1.8), ...probe),
    ink('Siyah prob', ICE, circ(26.6, 33, 1.8), ...probe.map((p) => mirrored(p))),
    ink('Prob uçları', YELLOW, '4 16.6, 4 11', '40 16.6, 40 11'),
  ];
};

const nightShift = (): TemplatePart[] => [
  ink('Kupa', ICE, '30 43.4*, 9.6 43.4*, 7.4 19*, 32.2 19*z', '33.4 23.4, 38.4 23.8, 40.8 28.4, 38.6 33.8, 32 35.6'),
  ink('Kod', GREEN, '16 26.6, 12.4 31*, 16 35.4', '21.6 25.6, 18.2 36.4', '23.8 26.6, 27.4 31*, 23.8 35.4'),
  ink('Buhar', AMBER, '13.6 16.6, 11.6 12.8, 14.6 8.8, 12.6 4.4', '20 16.6, 18 12.8, 21 8.8, 19 4.4'),
  ink('Ay', YELLOW, '36.4 0.4, 31.6 1.6, 28.4 6, 29.4 11.4, 34 14.6, 39.8 13.6!, 35.8 10.4, 34.6 5.4z'),
  ink('Yıldızlar', YELLOW, dot(42, 5), dot(26, -1)),
];

/** The master of the workshop: magnifying glasses and a moustache you could solder with. */
const master = (): TemplatePart[] => [
  ink('Yüz', AMBER, '12 11.6, 12 20.6', '32 11.6, 32 20.6', '16.4 29.4, 18.6 31.6, 22 32.6, 25.4 31.6, 27.6 29.4', '12.4 9, 15 3.6, 22 0.8, 29 3.6, 31.6 9', '10.6 15, 8.2 15.6, 8.2 20, 10.8 21.6', '33.4 15, 35.8 15.6, 35.8 20, 33.2 21.6'),
  ink('Büyüteçler', ICE, circ(17.4, 14.6, 4), circ(26.6, 14.6, 4)),
  ink('Gözler', YELLOW, dot(17.4, 14.6), dot(26.6, 14.6)),
  ink('Bıyık', ICE, '22 25.4, 17.4 26.6, 11.6 29.4!, 13.4 23.8, 17.6 20.6, 22 21.8, 26.4 20.6, 30.6 23.8, 32.4 29.4!, 26.6 26.6z'),
  ink('Önlük', RED, '4 45, 5.6 37.6, 11 34.6, 16.4 33.4', '40 45, 38.4 37.6, 33 34.6, 27.6 33.4', '14.6 35.4, 15.6 45', '29.4 35.4, 28.4 45', '17 40, 27 40'),
];

/** The apprentice, pencil in her bun. */
const apprentice = (): TemplatePart[] => [
  ink('Saç', RED, circ(22, 1, 4.2), '11 28, 9.4 20, 10.8 12, 15.4 7.6, 22 6.6, 28.6 7.6, 33.2 12, 34.6 20, 33 28', '12.8 18, 17.4 16, 21 11.4!, 25.8 16, 31.2 18'),
  ink('Kalem', YELLOW, '10.4 4.4, 33.6 -2.4'),
  ink('Yüz', AMBER, '13.2 20.4, 13.8 25.6, 17 30.2, 22 32, 27 30.2, 30.2 25.6, 30.8 20.4'),
  ink('Gözler', ICE, dot(17.8, 22), dot(26.2, 22)),
  ink('Gülümseme', RED, '18.4 26.6, 22 28.6, 25.6 26.6'),
  ink('Tulum', ICE, '18.4 33.6, 11 36, 6.4 39.6, 5.4 45', '25.6 33.6, 33 36, 37.6 39.6, 38.6 45', '14.4 45, 14.4 40.4*, 29.6 40.4*, 29.6 45'),
];

/** The tester: nothing leaves the bench before he has broken it once. */
const tester = (): TemplatePart[] => [
  ink('Saç', ICE, '9.4 19.4, 6.8 15.4, 8.4 11.6, 7.4 7.4, 11.4 5.2, 13.2 1.4, 17.6 2, 22 -0.6, 26.4 2, 30.8 1.4, 32.6 5.2, 36.6 7.4, 35.6 11.6, 37.2 15.4, 34.6 19.4', '12.4 12.4, 15.4 10, 18.6 12, 22 9.6, 25.4 12, 28.6 10, 31.6 12.4'),
  ink('Yüz', AMBER, '11.4 21, 12.2 26, 15.8 31, 22 33, 28.2 31, 31.8 26, 32.6 21'),
  ink('Gözlük', RED, circ(17.2, 19, 4.1), circ(26.8, 19, 4.1)),
  ink('Gözler', YELLOW, dot(17.2, 19), dot(26.8, 19)),
  ink('Ağız', RED, '18.8 27, 22 28.2, 25.6 26.4'),
  ink('Kapüşonlu', GREEN, '15.4 34, 9.6 35.6, 5.4 39.4, 4.4 45', '28.6 34, 34.4 35.6, 38.6 39.4, 39.6 45', '17 35, 22 39.6*, 27 35', '18.6 40.4, 18.6 45', '25.4 40.4, 25.4 45'),
];

/** The boss, with a chip for a brooch. */
const boss = (): TemplatePart[] => [
  ink('Saç', YELLOW, '12.6 29.4*, 8.6 28.4*, 8 20, 9.6 10.6, 14.6 4.6, 22 2.6, 29.4 4.6, 34.4 10.6, 36 20, 35.4 28.4*, 31.4 29.4*, 31.4 19, 27 16.4, 23.6 10.4!, 18.6 16.4, 12.6 19z'),
  ink('Yüz', AMBER, '14.4 21.4, 15 26.4, 17.8 30.4, 22 32, 26.2 30.4, 29 26.4, 29.6 21.4'),
  ink('Gözler', ICE, dot(18, 22), dot(26, 22)),
  ink('Dudak', RED, '19.4 26.8, 22 28.2, 24.6 26.8'),
  ink('Ceket', ICE, '16 34, 8.8 36.2, 5 39.8, 4 45.4', '28 34, 35.2 36.2, 39 39.8, 40 45.4', '17.6 34.6, 22 45!, 26.4 34.6'),
  ink('Broş', GREEN, '34 43.6*, 30 43.6*, 30 39.6*, 34 39.6*z'),
];

const item = maker('devre');

export const CIRCUIT_PARTS: NeonTemplate[] = [
  item('tabela', 'Devre Pazarı', '🏮', 'Tentenin altında ne ararsan var', stall()),
  item('mutlu-cip', 'Mutlu Çip', '🙂', 'Bugün hiç hata vermedi', happyChip()),
  item('555', '555 Zamanlayıcı', '⏱️', 'Her atölyenin emektarı', timer()),
  item('ve', 'VE Kapısı', '🔀', 'İkisi de evet derse', and()),
  item('veya', 'VEYA Kapısı', '🔀', 'Biri evet dese yeter', or()),
  item('ya-da', 'YA DA Kapısı', '🔀', 'İkisi birden olmaz (XOR)', xor()),
  item('degil', 'DEĞİL Kapısı', '🔁', 'Ne dersen tersini söyler', not()),
  item('opamp', 'Op-amp', '📐', 'Fısıltıyı bağırtıya çevirir', opAmp()),
  item('led', 'LED', '💡', 'Neonun küçük kardeşi', led()),
  item('transistor', 'Transistör', '🔌', 'Ok dışarı, demek ki NPN', transistor()),
  item('direnc', 'Direnç', '🎨', 'Yeşil mavi kırmızı: 5,6 kΩ', resistor()),
  item('gosterge', 'Gösterge', '🔢', 'Her şeyin cevabı', sevenSegment()),
];

export const CIRCUIT_GADGETS: NeonTemplate[] = [
  item('cay-robotu', 'Çay Robotu', '🫖', 'Tek şeker, karıştırması ekstra', teaRobot()),
  item('ugur-kedisi', 'Uğur Kedisi', '🐱', 'Beş voltla el sallar', luckyCat()),
  item('osiloskop', 'Osiloskop', '📈', 'Göremediğin hatayı gösterir', scope()),
  item('kurye-dronu', 'Kurye Dronu', '🚁', 'Parçalar yarın kapında', drone()),
  item('cep-konsolu', 'Cep Konsolu', '🎮', 'Mesai bitince açılır', handheld()),
  item('akilli-saksi', 'Akıllı Saksı', '🪴', 'Susayınca mesaj atar', smartPot()),
  item('simit-makinesi', 'Simit Makinesi', '🥯', 'Prototipi test ettik, afiyet oldu', simitMachine()),
  item('trafik-isigi', 'Trafik Işığı', '🚦', 'Her mühendisin ilk projesi', trafficLight()),
  item('usb-vantilator', 'USB Vantilatör', '🌀', 'Lehim dumanına birebir', usbFan()),
];

export const CIRCUIT_TILES: NeonTemplate[] = [
  item('kirmizi-ejder', 'Kırmızı Ejder', '🀄', '中: tam ortasından vurdu', redDragon()),
  item('yesil-ejder', 'Yeşil Ejder', '🐉', '發: bereket getirir', greenDragon()),
  item('beyaz-ejder', 'Beyaz Ejder', '⬜', 'Boş sanma, en ağırı o', whiteDragon()),
  item('yedi-wan', 'Yedi Wan', '🀍', '七萬: yetmiş bin değil, taş', sevenWan()),
  item('dogu', 'Doğu Rüzgârı', '🀀', '東: ilk eli o dağıtır', eastWind()),
  item('uc-daire', 'Üç Daire', '🀛', 'Trafik ışığı değil, taş', threeCoins()),
  item('alti-bambu', 'Altı Bambu', '🎋', 'Say bakalım, altı', sixBamboo()),
  item('kus', 'Bambu Kuşu', '🐦', 'Bir bambu ama kuş', bird()),
  item('erik-cicegi', 'Erik Çiçeği', '🌸', 'Bonus taş, masayı süsler', plumBlossom()),
  item('zar', 'Zarlar', '🎲', 'Duvarın nereden açılacağını söyler', dice()),
];

export const CIRCUIT_WORKSHOP: NeonTemplate[] = [
  item('havya', 'Lehim Havyası', '🔥', 'Ucuna dokunma, üç yüz derece', solderingIron()),
  item('datasheet', 'Datasheet', '📄', 'Cevap 47. sayfada', datasheet()),
  item('yeni-siparis', 'Yeni Sipariş', '✉️', 'Teslim tarihi: dün', newOrder()),
  item('atolye-kedileri', 'Atölye Kedileri', '🐈', 'Rafın asıl sahipleri', cats()),
  item('multimetre', 'Multimetre', '🔋', 'Bip dediyse sağlam', multimeter()),
  item('gece-mesaisi', 'Gece Mesaisi', '☕', 'Bir derleme daha, sonra uyku', nightShift()),
  item('usta', 'Lehim Ustası', '👨‍🔧', 'Soğuk lehimi sesinden tanır', master()),
  item('cirak', 'Çırak', '👩‍🔧', 'Kalemi topuzunda, aklı devrede', apprentice()),
  item('testci', 'Testçi', '🤓', 'Bozamadığını onaylar', tester()),
  item('sef', 'Şef', '💼', 'Sadece küçük bir değişiklik', boss()),
];
