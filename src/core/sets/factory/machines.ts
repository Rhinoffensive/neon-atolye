/**
 * Factory and railway machines, an original set: every drawing is our own design of a real kind of
 * machine. FACTORY_TRANSPORT moves things about, FACTORY_MACHINES makes them. ICE stands for steel,
 * glass and steam, AMBER for crates, brick and brass, RED for paint and warning lamps, YELLOW for light
 * and power, GREEN for lit signals and enamel.
 */
import { arc, type NeonTemplate, type TemplatePart } from '../../templates';
import { AMBER, GREEN, ICE, PX, RED, YELLOW, circ, dot, ink, maker, mirrored, r2, shift } from '../kit';

// ---------------------------------------------------------------- moving things about

/** Side view: parcels riding a belt that runs around two drums. */
const conveyor = (): TemplatePart[] => [
  ink('Bant', ICE, '38 33.4, 6 33.4, 3.4 32.3, 2.4 29.9, 3.4 27.5, 6 26.4, 38 26.4, 40.6 27.5, 41.6 29.9, 40.6 32.3z'),
  ink('Ayaklar', ICE, '7.6 42, 10 35.6*, 16 35.6*, 18.4 42', '25.6 42, 28 35.6*, 34 35.6*, 36.4 42'),
  ink('Makaralar', YELLOW, circ(6.4, 29.9, 1.65), dot(14.2, 29.9), dot(22, 29.9), dot(29.8, 29.9), circ(37.6, 29.9, 1.65)),
  ink('Koliler', AMBER, '30 24.6*, 16.6 24.6*, 16.6 11*, 30 11*z', '13.4 24.6*, 4.6 24.6*, 4.6 16*, 13.4 16*z', '19.4 21.8, 27.2 13.8'),
  ink('Koli bandı', RED, '9 17.6, 9 23', '19.4 17, 22.6 13.8', '24 21.8, 27.2 18.6'),
  ink('Varil', GREEN, '39.6 24.6*, 33.8 24.6*, 33 19.4, 33.8 14.2*, 39.6 14.2*, 40.4 19.4z', '34.8 17.8, 38.6 17.8', '34.8 21, 38.6 21'),
];

/** The belt runs through the arch of a road bridge, pines on top. */
const underpass = (): TemplatePart[] => [
  ink('Bant', ICE, '40 41.4, 4 41.4, 1.6 40.2, 0.8 38.6, 1.6 37, 4 35.8, 40 35.8, 42.4 37, 43.2 38.6, 42.4 40.2z'),
  ink('Makaralar', YELLOW, dot(5, 38.6), dot(16.4, 38.6), dot(27.6, 38.6), dot(39, 38.6)),
  ink('Köprü', AMBER, '1.6 33.8, 1.6 17*, 42.4 17*, 42.4 33.8', '8 33.8, 8 30, 12 23.2, 22 19.6, 32 23.2, 36 30, 36 33.8'),
  ink('Koliler', RED, '20.4 34*, 12.4 34*, 12.4 26.4*, 20.4 26.4*z', '31.6 34*, 23.6 34*, 23.6 26.4*, 31.6 26.4*z'),
  ink('Çamlar', GREEN, '6 15*, 15.6 15*, 10.8 2*z', '17.4 15*, 24.2 15*, 20.8 6.8*z', '30 15*, 38 15*, 34 4.2*z'),
];

/** Seen from above: one belt in, two out, and the flap that decides who goes where. */
const sorter = (): TemplatePart[] => [
  ink('Bant', ICE, '16.4 42*, 27.6 42*, 27.6 30, 30.2 24.4, 42 12.6*, 33.6 4.2*, 22 16*, 10.4 4.2*, 2 12.6*, 13.8 24.4, 16.4 30z'),
  ink('Oklar', YELLOW, '19 39.6, 22 36.6*, 25 39.6', '19 35.2, 22 32.2*, 25 35.2', '12.2 8.6, 7.4 8.6*, 7.4 13.4', '31.8 8.6, 36.6 8.6*, 36.6 13.4'),
  ink('Kapak', RED, circ(22, 20.6, 1.65), '21 22.8, 17.8 28.6'),
  ink('Koli', AMBER, '13 20.4*, 9.6 17*, 13.6 13*, 17 16.4*z'),
  ink('Top', GREEN, circ(30.8, 16.2, 2.74)),
];

/** An arm with three joints stacking crates. */
const robotArm = (): TemplatePart[] => [
  ink(
    'Kol',
    RED,
    '16 35, 9.8 34.4, 7.4 29.4, 9 24.6, 12.4 11.4, 13.8 7.2, 17.6 5.2, 21.4 7.2, 22.2 11.4, 20.2 16.4, 18.4 25.6, 18.2 30.6z',
    '23.4 7.8, 33.2 9.8, 37 10.6, 38.8 13.8, 37 17, 32.4 17, 22.6 14.2',
  ),
  ink('Mafsallar', ICE, circ(12.9, 29.6, 2.74), circ(17.4, 10, 2.02), circ(34.4, 13.6, 1.65)),
  ink('Kaide', ICE, '4 42, 6 37.4*, 20 37.4*, 22 42'),
  ink('Hortum', YELLOW, '5.4 34.4, 3.8 28, 6.4 17.6, 8.6 8, 12.4 3.4, 18 2.2, 24 5'),
  ink('Tutucu', ICE, '29.2 25.4, 29.2 19.2*, 40.4 19.2*, 40.4 25.4'),
  ink('Koliler', AMBER, '38.6 29.2*, 31 29.2*, 31 21.6*, 38.6 21.6*z', '33.4 42*, 25.4 42*, 25.4 34.4*, 33.4 34.4*z', '43.4 42*, 35.4 42*, 35.4 34.4*, 43.4 34.4*z'),
];

/** A small shunting engine under steam. */
const steamLoco = (): TemplatePart[] => [
  ink(
    'Kazan',
    RED,
    '15.6 16, 35.6 16, 38.4 17.8, 39.2 21, 38.4 24.4, 35.6 26.2, 15.6 26.2',
    '21.4 17.8, 21.4 24.4',
    '29.4 17.8, 29.4 24.4',
    '21.6 14.2, 22.2 11.6, 24.8 10.2, 27.4 11.6, 28 14.2',
    '32.8 14.2, 32.8 10.4, 31 6.8*, 38.6 6.8*, 36.8 10.4, 36.8 14.2',
  ),
  ink('Kabin', RED, '4.4 11.4, 4.4 28*, 13.6 28*, 13.6 11.4', '1.8 9.4, 9 7.8, 16.2 9.4'),
  ink('Pencere', YELLOW, '11.3 19*, 6.7 19*, 6.7 13.4*, 11.3 13.4*z', circ(41.4, 13.8, 1.29)),
  ink('Şasi', AMBER, '2 30.2, 38.4 30.2'),
  ink('Mahmuz', AMBER, '40 31.4, 43.4 40*, 35.8 40'),
  ink('Tekerlekler', ICE, circ(9.6, 36.6, 4.19), circ(20.6, 36.6, 4.19), circ(30.6, 38, 2.74)),
  ink('Biyel', YELLOW, '9.6 36.6, 20.6 36.6'),
  ink('Duman', ICE, '34.6 4, 32.4 1.2, 28.8 1.4, 27 4.4, 23.8 2.8, 20.4 3.8, 19 6.6, 15.6 5.2, 11.6 5.6'),
];

/** Where the track ends: striped beam, two buffers and the red lamp. */
const bufferStop = (): TemplatePart[] => [
  ink('Kiriş', RED, '39 20.4*, 5 20.4*, 5 12.4*, 39 12.4*z'),
  ink('Şeritler', ICE, '9 18.6, 13.4 14.2', '15.8 18.6, 20.2 14.2', '22.6 18.6, 27 14.2', '29.4 18.6, 33.8 14.2'),
  ink('Tamponlar', AMBER, circ(10.6, 25.8, 3.1), circ(33.4, 25.8, 3.1)),
  ink('Fener', RED, circ(22, 6.4, 2.74)),
  ink('Işık', YELLOW, '16.6 6.4, 11.8 6.4', '27.4 6.4, 32.2 6.4', '18 2.6, 14.6 -0.8', '26 2.6, 29.4 -0.8'),
  ink('Raylar', ICE, '17 22.4, 7.6 42.4', '19 22.4, 10.4 42.4', '25 22.4, 33.6 42.4', '27 22.4, 36.4 42.4'),
  ink('Traversler', AMBER, '19.8 27.4, 24.2 27.4', '18 32.6, 26 32.6', '15.6 38.4, 28.4 38.4', '4 38.4, 7.8 38.4', '36.2 38.4, 40 38.4'),
];

/** Crossed boards, two lamps that take turns and the lowered barrier. */
function levelCrossing(): TemplatePart[] {
  const board = (deg: number, ...lines: string[]) => lines.map((l) => shift(l, 22, 9.6, 1, deg));
  return [
    ink('Çapraz levha', RED, ...board(28, '-15 1.9*, -3 1.9, 15 1.9*, 15 -1.9*, -15 -1.9*z'), ...board(-28, '3.6 1.9, 15 1.9*, 15 -1.9*, 1 -1.9', '-1 1.9, -15 1.9*, -15 -1.9*, -3.6 -1.9')),
    ink('Lambalar', YELLOW, circ(11.4, 25.2, 2.74)),
    ink('Sönük lamba', RED, circ(32.6, 25.2, 2.74)),
    ink('Siperlik', ICE, '6.8 24, 8.2 21.4, 11.4 20.2, 14.6 21.4, 16 24', '28 24, 29.4 21.4, 32.6 20.2, 35.8 21.4, 37.2 24'),
    ink('Direk', ICE, '18 25.6, 26 25.6', '21 17.6, 21 23.8', '23 17.6, 23 23.8', '21 27.4, 21 31.4', '23 27.4, 23 31.4', '15 42.4, 21 42.4*, 21 36.8', '29 42.4, 23 42.4*, 23 36.8'),
    ...[0, 1, 2, 3, 4].map((i) => ink('Bariyer', i % 2 ? ICE : RED, shift('7.4 3*, 0 3*, 0 0*, 7.4 0*z', 1.1 + 8.6 * i, 32.6))),
  ];
}

/** An off-road pickup with its bed full. */
const pickup = (): TemplatePart[] => [
  ink(
    'Kaporta',
    GREEN,
    '27.6 31.4*, 17.2 31.4*, 16 28.2, 11.4 26.2, 6.8 28.2, 5.6 31.4*, 1.6 31.4*, 1.6 22.8*, 18.6 22.8*, 20.4 14.4*, 29.4 14.4*, 33 22.6*, 41.8 24.2*, 42.6 31.4*, 39.2 31.4*, 38 28.2, 33.4 26.2, 28.8 28.2z',
    '19.8 24.8, 19.8 29.6',
  ),
  ink('Cam', ICE, '30.8 21.6*, 21.8 21.6*, 23 16.4*, 28.4 16.4*z'),
  ink('Tekerlekler', ICE, circ(11.4, 33, 4.55), circ(33.4, 33, 4.55)),
  ink('Jantlar', AMBER, circ(11.4, 33, 2.02), circ(33.4, 33, 2.02)),
  ink('Yük', AMBER, '9.6 20.8*, 3 20.8*, 3 13*, 9.6 13*z', '16.6 20.8*, 11.6 20.8*, 11.6 10.4*, 16.6 10.4*z'),
  ink('Işıklar', YELLOW, '21.6 12.2, 28.6 12.2'),
  ink('Zemin', RED, '0.6 40, 14 40, 20 38.8, 26 40, 43.4 40'),
];

/** A tracked tank in profile, hatch shut. */
const tank = (): TemplatePart[] => [
  ink('Palet', ICE, '34.6 40.2*, 9.4 40.2*, 2.4 34*, 5 29.4*, 39 29.4*, 41.6 34*z'),
  ink('Yol tekerleri', AMBER, circ(10.2, 34.8, 2.74), circ(18.1, 34.8, 2.74), circ(25.9, 34.8, 2.74), circ(33.8, 34.8, 2.74)),
  ink('Gövde', GREEN, '39.8 27.2*, 4.4 27.2*, 6.4 21.8*, 32.6 21.8*z', '9.6 24.6, 30.4 24.6'),
  ink('Kule', GREEN, '28.6 19.8*, 9.6 19.8*, 12 12.6*, 24.8 12.6*z', '27.6 14.2, 43.4 14.2*, 43.4 16.9*, 28.6 16.9'),
  ink('Kapak', YELLOW, '14.8 10.8, 15.4 8.4*, 21.4 8.4*, 22 10.8'),
  ink('Anten', RED, '11.6 10.6, 8 1.8'),
  ink('Şerit', RED, '14.4 16.4, 22.4 16.4'),
];

/** Our digger: a six-legged iron crab with grab buckets for claws. */
function crabDigger(): TemplatePart[] {
  const both = (...lines: string[]) => lines.flatMap((l) => [l, mirrored(l)]);
  return [
    ink('Gövde', AMBER, '31 31*, 13 31*, 9.4 26, 11 19.8, 15.8 15.8, 22 14.6, 28.2 15.8, 33 19.8, 34.6 26z', ...both('25.6 13.2, 26.6 9.6')),
    ink('Kabin camı', YELLOW, '26.4 24.4, 17.6 24.4, 15 22, 17.4 19.4, 22 18.4, 26.6 19.4, 29 22z'),
    ink('Izgara', RED, '15.6 27.8, 28.4 27.8'),
    ink('Gözler', GREEN, circ(16.6, 6.8, 1.65), circ(27.4, 6.8, 1.65)),
    ink('Kepçeler', RED, ...both('39 13.4, 34.8 11.2, 33.4 7, 35 2.8!, 38.4 7.8*, 41 1.4!, 44 6, 43 11z')),
    ink('Bacaklar', ICE, ...both('35.8 21.4, 39.4 19.8, 40 15.6', '36.6 25.8, 41 24.8*, 43.6 32.4', '35.4 29.2, 39.4 30*, 41 39', '32.6 33, 36 34.8*, 36.4 42.4')),
  ];
}

/** Two rotors, one parcel. */
const cargoDrone = (): TemplatePart[] => [
  ink('Gövde', ICE, '27 20.6, 17 20.6, 13.8 17.6, 15.4 13.6, 22 11.8, 28.6 13.6, 30.2 17.6z'),
  ink('Kollar', ICE, '12.2 15.6, 6.2 12.6*, 6.2 8.2', '31.8 15.6, 37.8 12.6*, 37.8 8.2', '16.6 22.4, 13.4 26.4*, 7.6 26.4', '27.4 22.4, 30.6 26.4*, 36.4 26.4'),
  ink('Pervaneler', YELLOW, '9 7, 3.4 7, 0.4 5.2, 3.4 3.4, 9 3.4, 12 5.2z', '40.6 7, 35 7, 32 5.2, 35 3.4, 40.6 3.4, 43.6 5.2z'),
  ink('Kamera', RED, circ(22, 16.4, 2.02)),
  ink('Sinyal', GREEN, '19 8.6, 22 7.4, 25 8.6', '16.6 5, 22 2.8, 27.4 5'),
  ink('Askı', ICE, '20 22.4, 20 27.2', '24 22.4, 24 27.2'),
  ink('Koli', AMBER, '30 42*, 14 42*, 14 29*, 30 29*z'),
  ink('Koli bandı', RED, '22 30.6, 22 40.4', '16 35.5, 20.4 35.5', '23.6 35.5, 28 35.5'),
];

/** Hard hat, spanner, toolbox and a single wheel. */
const builderBot = (): TemplatePart[] => [
  ink('Baret', YELLOW, '14 10, 14.8 5.8, 18 2.6, 22 1.6, 26 2.6, 29.2 5.8, 30 10', '11 11.8, 33 11.8', '19.6 5, 19 9.4', '24.4 5, 25 9.4'),
  ink('Kafa', ICE, '15.4 13.6, 15.4 20*, 28.6 20*, 28.6 13.6'),
  ink('Gözler', GREEN, dot(19.2, 16.2), dot(24.8, 16.2)),
  ink('Gövde', ICE, '27.6 35*, 16.4 35*, 14.8 28.4, 16.4 22*, 27.6 22*, 29.2 28.4z', circ(22, 40, 3.46)),
  ink('Gösterge', RED, circ(22, 28.4, 2.74)),
  ink('Kollar', ICE, '12.8 25.6, 8.2 27, 6.6 21.4', '31.2 25.4, 36.8 25.6, 38.2 29.6'),
  ink('İngiliz anahtarı', AMBER, '3.2 3, 2.4 6.2, 4 8.8, 6.6 9.6, 9.2 8.8, 10.8 6.2, 10 3', '6.6 11.2, 6.6 19.6'),
  ink('Alet çantası', RED, '43.6 42.6*, 32.6 42.6*, 32.6 35.8*, 43.6 35.8*z', '34.8 34.2, 36 31.4, 40.2 31.4, 41.4 34.2'),
  ink('Kilit', YELLOW, '35.8 39, 40.4 39'),
];

/** Landing deck on braced legs, one drone coming in. */
const droneTower = (): TemplatePart[] => [
  ink('Pist', ICE, '33 26*, 11 26*, 3.4 22*, 11 18*, 33 18*, 40.6 22*z'),
  ink('Pist ışığı', YELLOW, '27 23.8, 17 23.8, 13.4 22, 17 20.2, 27 20.2, 30.6 22z'),
  ink('Ayaklar', ICE, '10.4 28, 7 42.6', '33.6 28, 37 42.6', '12.6 28, 34 41', '31.4 28, 10 41'),
  ink('Lambalar', GREEN, dot(22, 29.6), dot(22, 39.4)),
  ink('Dron', AMBER, '25.4 15.4, 18.6 15.4, 16.2 13, 18.6 10.6, 25.4 10.6, 27.8 13z', '14.8 11.8, 11.4 9.2', '29.2 11.8, 32.6 9.2'),
  ink('Pervaneler', RED, '6.4 7.2, 16.4 7.2', '27.6 7.2, 37.6 7.2'),
  ink('Sinyal', GREEN, '18.6 6.2, 22 4.8, 25.4 6.2', '15.8 2.8, 22 0.2, 28.2 2.8'),
];

/** Lattice mast with two pairs of arms, insulators and sagging wires. */
function pylon(): TemplatePart[] {
  const both = (...lines: string[]) => lines.flatMap((l) => [l, mirrored(l)]);
  return [
    ink(
      'Direk',
      ICE,
      '11.4 42.4, 18.2 23, 19.6 8.4, 22 1.6*, 24.4 8.4, 25.8 23, 32.6 42.4',
      '21.6 11.6, 23.8 15*, 19.6 20*, 25.2 27.6',
      '16.8 30.4, 27.2 30.4',
      ...both('10.6 13, 17.6 13', '12.4 11, 17.8 7.8', '5.8 24.4, 16.2 24.4', '7.6 22.4, 16.8 17.8'),
    ),
    ink('İzolatörler', RED, dot(11.4, 16.4), dot(32.6, 16.4), dot(7.4, 27.8), dot(36.6, 27.8)),
    ink('Teller', YELLOW, ...both('9.6 18.6, 5.4 19.8, 1.4 19.4', '9 31, 5.4 32.4, 1.4 32')),
    ink('İkaz levhası', AMBER, '26.8 40.6*, 17.2 40.6*, 22 32.4*z'),
  ];
}

// ---------------------------------------------------------------- making things

/** Grid units per gear tooth along the pitch circle. */
const TOOTH_PITCH = 6.4;

/** Closed gear outline: n teeth of one size, so any two of them mesh; a tooth points to `deg`. */
function gear(cx: number, cy: number, n: number, deg: number): string {
  const r = (TOOTH_PITCH * n) / (2 * Math.PI);
  const at = (radius: number, a: number) => `${r2(cx + radius * Math.cos(a))} ${r2(cy + radius * Math.sin(a))}*`;
  const root = r - 1.15;
  const tip = r + 1.15;
  const points: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = (deg * Math.PI) / 180 + (2 * Math.PI * i) / n;
    const next = a + (2 * Math.PI) / n;
    points.push(at(root, a + 1.65 / root), at(root, next - 1.65 / root), at(tip, next - 1 / tip), at(tip, next + 1 / tip));
  }
  return `${points.join(', ')}z`;
}
/** Straight strokes around x, y from radius r0 to r1, one for every angle. */
const rays = (x: number, y: number, r0: number, r1: number, ...degs: number[]): string[] =>
  degs.map((deg) => {
    const c = Math.cos((deg * Math.PI) / 180);
    const s = Math.sin((deg * Math.PI) / 180);
    return `${r2(x + r0 * c)} ${r2(y + r0 * s)}, ${r2(x + r1 * c)} ${r2(y + r1 * s)}`;
  });

/** Part of a circle around x, y from angle a0 to a1 (0 = right, clockwise). */
const bow = (x: number, y: number, r: number, a0: number, a1: number): string => arc((x - 22) * PX, (y - 22) * PX, r * PX, a0, a1);

/** Three gears in mesh: twelve, seven and six teeth. */
const gearTrain = (): TemplatePart[] => [
  ink('Büyük dişli', AMBER, gear(15, 28.6, 12, -48), circ(15, 28.6, 3.1), ...rays(15, 28.6, 4.8, 9.2, -90, -18, 54, 126, 198)),
  ink('Orta dişli', ICE, gear(29.1, 12.9, 7, 157.7), circ(29.1, 12.9, 2.38)),
  ink('Küçük dişli', RED, gear(37.7, 25.2, 6, 264.9), circ(37.7, 25.2, 1.65)),
];

/** A potter's bottle kiln with the fire lit. */
const bottleKiln = (): TemplatePart[] => [
  ink('Tuğla gövde', AMBER, '32.6 42.4*, 11.4 42.4*, 8.8 34.4, 9.6 27, 14.4 19, 16.8 12, 17.4 6.4*, 26.6 6.4*, 27.2 12, 29.6 19, 34.4 27, 35.2 34.4z'),
  ink('Çemberler', ICE, '16.2 18.8, 22 20.2, 27.8 18.8', '12.2 25.4, 22 27.4, 31.8 25.4'),
  ink('Tuğlalar', RED, '19.2 14.8, 23.4 15', '20.8 10.4, 25 10.2', '14.2 22.2, 18.8 23.2', '25.2 23.2, 29.8 22.2'),
  ink('Ocak ağzı', RED, '14.4 40.4, 14.4 35.4, 17.2 31.2, 22 29.6, 26.8 31.2, 29.6 35.4, 29.6 40.4'),
  ink('Ateş', YELLOW, '22 40.6, 18.6 39.6, 17.6 36.8, 19.8 34.6, 21.8 31.8!, 23.6 34.4, 26.2 37, 25.4 39.6z'),
  ink('Duman', ICE, '22 4.4, 19.8 1.6, 21.8 -1.2, 25.6 -1, 28 1.6, 31.6 0.6, 34.8 2.4'),
];

/** Derrick, drive head and a screw on its way to the ore. */
const augerRig = (): TemplatePart[] => [
  ink('Kule', ICE, '9.6 21, 18.8 2.4*, 25.2 2.4*, 34.4 21'),
  ink('Motor', RED, '26.6 13.4*, 17.4 13.4*, 17.4 7*, 26.6 7*z'),
  ink('Burgu', ICE, ...[18, 21.8, 25.6, 29.4, 33.2, 37].map((y) => `17.6 ${r2(y + 1.6)}, 20 ${r2(y + 1)}, 24 ${r2(y - 1)}, 26.4 ${r2(y - 1.6)}`), '18.2 40, 22 43.8*, 25.8 40'),
  ink('Zemin', AMBER, '0.6 23, 14.4 23', '29.6 23, 43.4 23'),
  ink('Katmanlar', RED, '0.6 28.6, 6 27.6, 14.4 29.4', '29.6 28.4, 37 30, 43.4 28.6', '1 41.4, 8 40, 15.6 41.6', '28.6 41, 36 42.2, 43 40.8'),
  ink('Cevher', GREEN, '10 36.8, 6 36.8, 4.4 34.6, 6.4 32.4, 9.8 32.6, 11.6 34.8z', '38.6 38, 34.6 38, 33 35.8, 35 33.6, 38.4 33.8, 40.2 36z'),
  ink('Altın', YELLOW, dot(31, 33.4), dot(13.4, 38)),
];

/** The nodding pump of an oil field, painted red. */
const pumpjack = (): TemplatePart[] => [
  ink('Kiriş', RED, shift('14.2 1.7*, -13 1.7*, -13 -1.7*, 14.2 -1.7*z', 23.6, 12.8, 1, 12)),
  ink('At başı', RED, shift('-1.2 8.2*, -1.2 -8.2*, -4.6 -6.6, -6.4 -2.4, -6.6 2.4, -5 7.2z', 9.5, 9.8, 1, 12)),
  ink('Ayak', ICE, '15.6 40.2, 20.4 17.2*, 24.4 17.2*, 29.2 40.2', '18.8 32.4, 26 32.4'),
  ink('Çubuk', YELLOW, '3 19.6, 3 34.8'),
  ink('Kuyu başı', ICE, '5.8 40.2*, 0.2 40.2*, 0.2 36.6*, 5.8 36.6*z'),
  ink('Krank', AMBER, circ(37, 30.8, 4.55), circ(37, 30.8, 1.65)),
  ink('Biyel', ICE, '38 18.6, 38 24.6'),
  ink('Şanzıman', ICE, '42.6 40.2*, 31.6 40.2*, 31.6 37.2*, 42.6 37.2*z'),
  ink('Kaide', AMBER, '0.4 42.6, 43 42.6'),
  ink('Petrol', GREEN, '10.4 34.8, 7.8 32.2, 8.4 29, 10.4 25.2!, 12.4 29, 13 32.2z'),
];

/** Microscope on the bench, with what it sees in the round window. */
const microscope = (): TemplatePart[] => [
  ink('Tüp', RED, shift('2.8 8*, -2.8 8*, -2.8 -8*, 2.8 -8*z', 21, 14.6, 1, 25)),
  ink('Mercekler', AMBER, shift('1.9 -9.8, 1.9 -13*, -1.9 -13*, -1.9 -9.8', 21, 14.6, 1, 25), shift('-1.8 9.8, -1.8 13*, 1.8 13*, 1.8 9.8', 21, 14.6, 1, 25)),
  ink('Gövde', ICE, '27.4 9.4, 34.6 14.4, 38 22.4, 36.8 30, 32.6 36.2', '26 14.4, 31 18, 33.2 23, 32.2 29, 27.4 34.4, 22.6 36.2'),
  ink('Ayak', ICE, '35.4 42.4*, 9 42.4*, 9 38.4*, 35.4 38.4*z'),
  ink('Tabla', YELLOW, '6.6 31.6, 26.4 31.6'),
  ink('Lam', GREEN, '9.4 29.4, 20.6 29.4'),
  ink('Görüntü', GREEN, circ(7.4, 12.4, 5.63), '4.4 13.6, 6 11, 8.4 13.6, 10.4 11.2'),
];

/** Radar scope: rings, the turning beam with its afterglow and three contacts. */
const radarScope = (): TemplatePart[] => [
  ink('Çerçeve', ICE, circ(22, 19.6, 17.6), '14 38.8, 10.6 43*, 33.4 43*, 30 38.8'),
  ink('Halkalar', GREEN, bow(22, 19.6, 12.4, -22, 250), bow(22, 19.6, 6.4, -22, 250)),
  ink('Tarama', YELLOW, ...rays(22, 19.6, 2.6, 15.8, -38)),
  ink('Tarama izi', AMBER, ...rays(22, 19.6, 4.6, 15.8, -60), ...rays(22, 19.6, 7, 15.8, -82)),
  ink('Hedefler', RED, ...[28, 118, 196].map((deg) => dot(r2(22 + 9.4 * Math.cos((deg * Math.PI) / 180)), r2(19.6 + 9.4 * Math.sin((deg * Math.PI) / 180))))),
];

/** The turning lamp that says: keep clear. */
const warningLamp = (): TemplatePart[] => [
  ink('Cam', RED, '10.6 32, 10.6 21, 13.4 14.4, 22 10.6, 30.6 14.4, 33.4 21, 33.4 32'),
  ink('Yansıtıcı', AMBER, '16 32, 16 23.4, 18 18.6, 22 16.8, 26 18.6, 28 23.4, 28 32'),
  ink('Ampul', YELLOW, circ(22, 25.4, 2.74)),
  ink('Kaide', ICE, '37.4 42.4*, 6.6 42.4*, 6.6 34.4*, 37.4 34.4*z'),
  ink('İkaz şeritleri', AMBER, '10.4 40.4, 14.4 36.4', '16.8 40.4, 20.8 36.4', '23.2 40.4, 27.2 36.4', '29.6 40.4, 33.6 36.4'),
  ink('Işık', YELLOW, ...rays(22, 23, 15.2, 21.6, -168, -141, -114, -66, -39, -12), '22 7.4, 22 1'),
];

/** Mill engine: cylinder, governor and a flywheel taller than the man who oils it. */
const millEngine = (): TemplatePart[] => [
  ink('Volan', RED, circ(30, 22.4, 12.8), ...rays(30, 22.4, 4.8, 10.6, -120, -60, 0, 60, 120)),
  ink('Göbek', ICE, circ(30, 22.4, 2.74)),
  ink('Silindir', ICE, '12.4 27*, 0.8 27*, 0.8 18*, 12.4 18*z'),
  ink('Biyel', YELLOW, '14 22.4, 25.6 22.4'),
  ink('Regülatör', AMBER, '6.6 16.2, 6.6 5.4', '4.8 6.4, 2.4 10', '8.4 6.4, 10.8 10', dot(1.6, 12.4), dot(11.6, 12.4)),
  ink('Buhar', ICE, '4.4 2.6, 7 0.4, 10.4 1, 12 3.6, 15.4 2.4, 18.4 3.4'),
  ink('Ayaklar', ICE, '3 28.8, 3 35.4', '10.2 28.8, 10.2 35.4'),
  ink('Tuğla temel', AMBER, '43 42.6*, 0.8 42.6*, 0.8 37.2*, 43 37.2*z', '9 39.9, 14 39.9', '29 39.9, 34 39.9'),
];

/** Two rows of cells turned to the morning sun. */
const solarPanel = (): TemplatePart[] => [
  ink(
    'Hücreler',
    ICE,
    ...[0, 1].flatMap((row) =>
      [0, 1, 2].map((col) => {
        const at = (u: number, v: number) => `${r2(16.8 + 9.2 * u - 3.2 * v)} ${r2(16 + 9.4 * v)}*`;
        const [u0, u1, v0, v1] = [col + 0.08, col + 0.92, row + 0.08, row + 0.92];
        return `${at(u1, v1)}, ${at(u0, v1)}, ${at(u0, v0)}, ${at(u1, v0)}z`;
      }),
    ),
  ),
  ink('Işıltı', YELLOW, '19.4 22.6, 22.2 18.6', '34 32.2, 36.8 28.2'),
  ink('Ayak', AMBER, '25 36.8, 25 42.4*, 15.4 42.4', '27.4 36.8, 27.4 42.4*, 37 42.4'),
  ink('Güneş', YELLOW, circ(9, 9, 3.82)),
  ink('Güneş ışınları', AMBER, ...rays(9, 9, 5.8, 9.8, -90, -45, 0, 90, 135, 180, 225)),
];

/** A full cell and an empty one on the same cable. */
const batteryPair = (): TemplatePart[] => [
  ink('Hücreler', ICE, '18.8 42*, 3.6 42*, 3.6 12.4*, 18.8 12.4*z', '40.4 42*, 25.2 42*, 25.2 12.4*, 40.4 12.4*z'),
  ink('Kutuplar', AMBER, '7.8 10.6, 7.8 7.4*, 14.6 7.4*, 14.6 10.6', '29.4 10.6, 29.4 7.4*, 36.2 7.4*, 36.2 10.6'),
  ink('Dolu', GREEN, ...[0, 1, 2].map((i) => shift('9.8 6*, 0 6*, 0 0*, 9.8 0*z', 6.3, 15.4 + 8.9 * i))),
  ink('Boş', RED, '37.7 39.2*, 27.9 39.2*, 27.9 34*, 37.7 34*z'),
  ink('Şimşek', YELLOW, '35.6 14.8, 29.2 23!, 36.4 23!, 30.2 31.4'),
  ink('Kablo', RED, '11.2 5.6, 12.6 2.8, 16.6 1.4, 27.2 1.4, 31.4 2.8, 32.8 5.6'),
];

/** Cooling tower and reactor hall. */
const powerStation = (): TemplatePart[] => [
  ink('Soğutma kulesi', AMBER, '2.4 41.4, 6.6 32, 8 25, 7 18.8', '26 41.4, 21.8 32, 20.4 25, 21.4 18.8', '17 17.4, 11.4 17.4, 7.8 15.4, 11.4 13.4, 17 13.4, 20.6 15.4z'),
  ink('Kuşaklar', RED, '10.2 23.4, 14.2 24.2, 18.2 23.4', '8.2 34, 14.2 35.4, 20.2 34'),
  ink('Buhar', ICE, '10.4 11, 7.4 9.4, 7 6, 10 4.2, 12 1.2, 16 0.8, 18.6 3.2, 22.4 3, 24.6 5.6, 23.4 8.6, 19.8 9.4, 18.4 11'),
  ink('Reaktör', ICE, '42.6 41.4*, 28.6 41.4*, 28.6 29.4, 30.4 24.6, 35.6 22, 40.8 24.6, 42.6 29.4z'),
  ink('İkaz', YELLOW, dot(35.6, 33), ...[90, 210, 330].map((deg) => bow(35.6, 33, 4.3, deg - 32, deg + 32))),
  ink('Zemin', GREEN, '0.6 43.4, 43.6 43.4'),
];

/** Rocket on the pad next to its service tower, engines lit. */
const launchPad = (): TemplatePart[] => [
  ink('Roket', ICE, '26.4 33.4*, 19.6 33.4*, 18 26, 18.4 17, 20.2 9.4, 23 3.6, 25.8 9.4, 27.6 17, 28 26z'),
  ink('Şeritler', RED, '20.4 12.4, 25.6 12.4', '20 28.6, 26 28.6'),
  ink('Pencere', YELLOW, circ(23, 19.4, 2.02)),
  ink('Kanatçıklar', RED, '16.6 24, 12.4 29.6, 12 36.4*, 17.6 33.6', '29.4 24, 33.6 29.6, 34 36.4*, 28.4 33.6'),
  ink('Alev', AMBER, '19.8 35.4, 19.6 38.4, 23 43.4, 26.4 38.4, 26.2 35.4'),
  ink('Alevin içi', YELLOW, '23 35.4, 23 39.6'),
  ink('Servis kulesi', AMBER, '1.4 42.8, 1.4 9.6*, 8.4 9.6*, 8.4 42.8', ...[15, 21.6, 28.2, 34.8].map((y) => `2.8 ${y}, 7 ${y}`), '10 13, 16.4 13', '10 21.6, 15.6 21.6'),
  ink('Duman', ICE, '30 43, 31.4 40.2, 34.8 39.6, 37.4 37.4, 41 38.8, 42.6 43', '11 43, 12.4 40.4, 16 41'),
  ink('Ay', YELLOW, '41 14.4!, 36.8 14.4, 33.8 11.6, 33.8 7.2, 36.8 4.4, 41 4.4!, 38.4 7, 37.8 9.4, 38.4 11.8z'),
];

/** Enamelled shade over the workbench. */
const workLamp = (): TemplatePart[] => [
  ink('Kablo', AMBER, '22 0.2, 22 6.8'),
  ink('Duy', ICE, '18.4 13, 18.4 8.6*, 25.6 8.6*, 25.6 13'),
  ink('Emaye abajur', GREEN, '5 26.6, 5.8 21.4, 10.4 16.8, 18 14.8, 26 14.8, 33.6 16.8, 38.2 21.4, 39 26.6', '2 28.6, 42 28.6'),
  ink('Işıltı', ICE, '9.6 24.4, 11.8 20.6, 17.4 18.2'),
  ink('Ampul', YELLOW, '17.4 30.4, 16.2 33.4, 18 37, 22 38.6, 26 37, 27.8 33.4, 26.6 30.4'),
  ink('Tel', RED, '19.8 31, 20.6 34.4, 23.4 34.4, 24.2 31'),
  ink('Işık', YELLOW, ...rays(22, 32, 8.8, 15.4, 18, 144, 162, 36), ...rays(22, 32, 8.8, 13, 62, 90, 118)),
];

const item = maker('fabrika');

export const FACTORY_TRANSPORT: NeonTemplate[] = [
  item('conveyor', 'Konveyör', '📦', 'Durursa herkes durur', conveyor()),
  item('underpass', 'Alt Geçit Bandı', '🌳', 'Çayır üstte, koliler altta', underpass()),
  item('sorter', 'Ayırıcı', '🔀', 'Koliler sola, toplar sağa', sorter()),
  item('robot-arm', 'Robot Kol', '🦾', 'Mola bilmez istifçi', robotArm()),
  item('steam-loco', 'Buharlı Lokomotif', '🚂', 'Raydan önce karşıya bakın', steamLoco()),
  item('buffer-stop', 'Hat Sonu', '🛑', 'Ray buraya kadar', bufferStop()),
  item('level-crossing', 'Hemzemin Geçit', '🚧', 'Dur, bak, dinle, sonra geç', levelCrossing()),
  item('pickup', 'Arazi Kamyoneti', '🛻', 'Kasa dolu, yol yok', pickup()),
  item('tracked-tank', 'Tank', '🪖', 'Park yeri aramaz', tank()),
  item('crab-digger', 'Yengeç Kazıcı', '🦀', 'Yan yan kazar, düz taşır', crabDigger()),
  item('cargo-drone', 'Kargo Dronu', '🚁', 'Kapıya değil, bacaya teslim', cargoDrone()),
  item('builder-bot', 'Usta Robot', '👷', 'Bareti takmadan işe başlamaz', builderBot()),
  item('drone-tower', 'Dron Kulesi', '📡', 'İniş izni verildi', droneTower()),
  item('pylon', 'Yüksek Gerilim Direği', '⚡', 'Kuşlar konar, siz konmayın', pylon()),
];

export const FACTORY_MACHINES: NeonTemplate[] = [
  item('gear-train', 'Dişli Takımı', '⚙️', 'Biri döner, hepsi döner', gearTrain()),
  item('bottle-kiln', 'Şişe Fırın', '🔥', 'Tuğla pişer, duman tüter', bottleKiln()),
  item('auger-rig', 'Sondaj Kulesi', '⛏️', 'Cevhere son iki tur', augerRig()),
  item('oil-pump', 'At Başı Pompa', '🛢️', 'Bütün gün evet der', pumpjack()),
  item('microscope', 'Mikroskop', '🔬', 'Küçük işler dairesi', microscope()),
  item('radar-scope', 'Radar Ekranı', '🎯', 'Üç hedef, bir tarama', radarScope()),
  item('warning-lamp', 'İkaz Lambası', '🚨', 'Dönüyorsa yaklaşma', warningLamp()),
  item('mill-engine', 'Buhar Makinesi', '♨️', 'Bir kürek kömür, bin tur', millEngine()),
  item('solar-panel', 'Güneş Paneli', '☀️', 'Gece mesaisi yok', solarPanel()),
  item('battery-pair', 'Akü Bankası', '🔋', 'Biri dolu, biri yolda', batteryPair()),
  item('power-station', 'Santral', '☢️', 'O duman değil, buhar', powerStation()),
  item('launch-pad', 'Fırlatma Rampası', '🚀', 'Son parça, son geri sayım', launchPad()),
  item('work-lamp', 'Atölye Lambası', '💡', 'Işık açık, usta içeride', workLamp()),
];
