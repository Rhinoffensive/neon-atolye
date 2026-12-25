/**
 * The hooded ghost of items.ts as it is, lantern in one hand and pack at its feet, with a weapon in the
 * hand that was free. Weapons are our own drawings. Each is drawn upright around the fist that holds it
 * (fist at 0, 0, tip upwards, edge to the left) and then leaned over by some degrees.
 */
import type { ChoiceSet, NeonTemplate, TemplatePart } from '../../templates';
import { AMBER, GREEN, ICE, RED, YELLOW, dot, fit, ink, jag, maker, mirrored, shift, zoom, zoomed } from '../kit';
import { ghostChoices, ghostLook } from './ghost';

/** where the free hand closes around a grip */
const HAND: [number, number] = [6.8, 16.5];
const GUARD = '-2.35 -2.8, 2.35 -2.8';

/** What a weapon is drawn with. */
interface Tools {
  /** lines in the coordinates of the ghost */
  z: (...paths: string[]) => string[];
  /** lines drawn around the fist, leaned over by some degrees */
  held: (deg: number) => (...paths: string[]) => string[];
  ring: (x: number, y: number, seam: number) => string;
}

interface Drawn {
  parts: TemplatePart[];
  choices: ChoiceSet[];
}

/** The ghost at scale k, and what its free hand holds. */
function armedGhost(weapon: (tools: Tools) => TemplatePart[], k = 1.3): Drawn {
  // the lines of the ghost, their ends trimmed so that every one of them lights up
  const z = (...paths: string[]) => zoom(k)(...paths).map(fit);
  const ring = (x: number, y: number, seam: number) => dot(zoomed(k, x), zoomed(k, y), seam);
  const parts = [
    ink(
      'Hayalet',
      ICE,
      ...z(
        '17.7 9.9, 17.8 7, 20 3.4, 22.3 7, 22.5 9.9',
        '16.4 13, 18.6 14, 21.6 14, 23.8 13',
        '16.5 11.1, 14.9 11.9, 14.4 15.4, 12 16.6, 9.8 16.4',
        '12 18, 12.8 20.8, 15.2 17.8, 16.2 15.2',
        '23.7 11.1, 25.4 11.9, 26.4 15.6, 28.8 17.6',
        '24.2 15.2, 25.4 18.6, 27.2 21.8',
        '16.8 20.2, 23.4 20.2',
        '16.6 22, 15.2 28, 13.6 35.4',
        '23.8 22, 25 27.4, 25.6 30',
        jag('13 37.4, 15.2 36, 17 38.8, 18.8 36.8, 20.6 39.4, 22.4 37, 24.2 39, 26 36.6'),
      ),
      ring(...HAND, 0),
    ),
    ink('Kıvrımlar', RED, ...z('18 16.8, 20 17.4, 22.4 16.8', '18.8 22.6, 17.4 34', '21.4 22.6, 21.8 34.4')),
    ink('Fener', GREEN, ...z('28 20.4*, 32.2 20.4*, 32.4 27*, 27.8 27*z', '28.8 19, 30.1 17.4, 31.4 19')),
    ink('Alev', YELLOW, ...z('30.1 22.3, 30.1 25.2')),
    ...ghostLook(k),
    ...weapon({ z, ring, held: (deg) => (...paths) => z(...paths.map((p) => shift(p, ...HAND, 1, deg))) }),
  ];
  return { parts, choices: ghostChoices(k) };
}

const katana = armedGhost(({ held }) => {
  const h = held(-40);
  return [
    ink('Kabza', RED, ...h('0 2.6, 0 5.6')),
    ink('Tsuba', YELLOW, ...h(GUARD)),
    ink('Katana', ICE, ...h('0.9 -4.4, 0.2 -9.4, 0.4 -13.6, 1.2 -16.6', '-0.9 -4.4, -1.7 -9, -1.5 -14, -0.2 -18, 1.8 -20.8')),
  ];
});

/** The blade is green all over: it is poisoned, and drips. */
const kryss = armedGhost(({ held, z, ring }) => {
  const h = held(-66);
  return [
    ink('Balçak', YELLOW, ...h(GUARD)),
    ink('Zehirli kryss', GREEN, ...h('1.7 -4.4, 0.9 -6.4, 2.3 -9.4, 0.4 -12.4, 1.4 -15.4, 0.6 -17.4', '-1.7 -4.4, -2.6 -6.4, -1 -9.4, -2.2 -12.4, -0.8 -15.4, -1.5 -17.6, -0.4 -20.6')),
    ink('Damla', GREEN, ...z('-11.8 11.7, -11.8 14.7'), ring(-11.8, 17.8, 270)),
  ];
});

const quarterStaff = armedGhost(({ held }) => [ink('Quarter Staff', AMBER, ...held(-4)('-0.6 -2.8, -0.6 -16.2', '0.6 -2.8, 0.6 -16.2', '-0.6 2.8, -0.6 21.4', '0.6 2.8, 0.6 21.4'))]);

const halberd = armedGhost(({ held }) => {
  const h = held(0);
  return [
    ink('Sap', AMBER, ...h('0 -2.6, 0 -10.8', '0 2.6, 0 21.3')),
    ink('Halberd', ICE, ...h('-1 -12.2, -1.4 -14.4, 0 -17.6, 1.4 -14.4, 1 -12.2', '-5.6 -13.8, -7 -8.8, -5.8 -3.8', '-1.6 -11, -3.2 -11, -4.6 -12', '-1.6 -6.4, -3.2 -6.4, -4.8 -5.4', '1.6 -10.4, 5.8 -8.8*, 1.6 -7')),
  ];
});

const doubleAxe = armedGhost(({ held }) => {
  const h = held(-14);
  const edge = '5.7 -16.2, 7.6 -10.6, 5.7 -5';
  const cheeks = ['1.5 -12.3, 3.2 -12.6, 4.9 -14.8', '1.5 -8.9, 3.2 -8.6, 4.9 -6.4'];
  return [
    ink('Sap', AMBER, ...h('0 -2.6, 0 -14.3', '0 2.6, 0 10.8')),
    ink('Balta', ICE, ...h(...cheeks, ...cheeks.map((c) => mirrored(c, 0)))),
    ink('Kanlı ağızlar', RED, ...h(edge, mirrored(edge, 0))),
  ];
});

const scythe = armedGhost(
  ({ z }) => [
    ink('Sap', AMBER, ...z('6.8 14, 6.8 2.2', '6.8 19.2, 6.8 38')),
    ink('Tırpan', ICE, ...z('5.2 -1.8, 11.6 -4, 18.2 -3.4, 23.8 0.2, 27.2 7', '5.6 0.4, 11.6 -1.4, 17.2 -1, 21.8 1.6, 24.6 5')),
  ],
  1.2,
);

const vikingSword = armedGhost(({ held }) => {
  const h = held(-22);
  return [
    ink('Kabza', AMBER, ...h('0 2.6, 0 5.6')),
    ink('Balçak', YELLOW, ...h(GUARD)),
    ink('Viking Sword', ICE, ...h('-1.1 -4.4, -1.1 -13.6, 0 -18!, 1.1 -13.6, 1.1 -4.4')),
  ];
});

const bow = armedGhost(({ z }) => [
  ink('Yay', AMBER, ...z('11.4 1.2, 8.6 4.2, 7.2 9, 6.8 13.9', '6.8 19.1, 7.2 24.1, 8.6 28.9, 11.4 31.8')),
  ink('Kiriş', ICE, ...z('11.4 3.4, 11.4 14.2', '11.4 22, 11.4 29.7')),
]);

const heavyCrossbow = armedGhost(({ held }) => {
  const h = held(-82);
  return [
    ink('Kundak', AMBER, ...h('0 -2.6, 0 -11')),
    ink('Kollar', AMBER, ...h('-6.8 -8.4, -4.8 -11.6, 0 -13, 4.8 -11.6, 6.8 -8.4')),
    ink('Kiriş', ICE, ...h('-5.8 -7.4, -1.5 -4.6', '5.8 -7.4, 1.5 -4.6')),
    ink('Ok', YELLOW, ...h('-1.9 -15.2, 0 -17.8*, 1.9 -15.2')),
  ];
});

const warHammer = armedGhost(({ held }) => {
  const h = held(-14);
  return [
    ink('Sap', AMBER, ...h('0 -2.6, 0 -9', '0 2.6, 0 10.8')),
    ink('Çekiç', ICE, ...h('4.3 -10.4*, -4.3 -10.4*, -4.3 -14.6*, 4.3 -14.6*z')),
  ];
});

const make = maker('uo');
const armed = (id: string, name: string, emoji: string, tip: string, ghost: Drawn): NeonTemplate =>
  make(id, name, emoji, tip, ghost.parts, ghost.choices);

export const UO_ARMED: NeonTemplate[] = [
  armed('ghost-katana', 'Katanalı Ghost', '⚔️', 'Swordsman: hızlı vurur, büyünü yarıda keser', katana),
  armed('ghost-kryss', 'Kryss’li Ghost', '🗡️', 'Fencer: ucundan Deadly Poison damlar', kryss),
  armed('ghost-quarter-staff', 'Quarter Staff’lı Ghost', '🥢', 'Macer: önce stamina’nı bitirir, sonra seni', quarterStaff),
  armed('ghost-halberd', 'Halberd’li Ghost', '🔱', 'Tank mage’in tek vuruşu', halberd),
  armed('ghost-double-axe', 'Double Axe’li Ghost', '🪓', 'Lumberjack: ağaç bitti, sıra sende', doubleAxe),
  armed('ghost-scythe', 'Scythe’lı Ghost', '🌙', 'Fenerini yaktı, seni arıyor', scythe),
  armed('ghost-viking-sword', 'Viking Sword’lu Ghost', '🛡️', 'Eski usul: kes, yürü, kes', vikingSword),
  armed('ghost-bow', 'Yaylı Ghost', '🏹', 'Archer: kaçana son söz', bow),
  armed('ghost-crossbow', 'Heavy Crossbow’lu Ghost', '🎯', 'Tek ok, yarım can', heavyCrossbow),
  armed('ghost-war-hammer', 'War Hammer’lı Ghost', '🔨', 'Zırhın varsa zırhını da ezer', warHammer),
];
