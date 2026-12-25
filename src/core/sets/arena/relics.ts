/**
 * What the champions of the arena fight for and with: weapons, potions and odd finds, all original
 * designs. ICE stands for steel, glass and crystal, AMBER for wood, leather and gold work, RED for fire
 * and cloth, YELLOW for sand, light and sparks, GREEN for scales, leaves and runes.
 */
import type { NeonTemplate, TemplatePart } from '../../templates';
import { AMBER, GREEN, ICE, RED, YELLOW, both, circ, dot, ink, maker, shift } from '../kit';
import { word } from '../letters';

/** A sword that never cools down. */
const emberBlade = (): TemplatePart[] => [
  ink('Namlu', ICE, '18.8 28, 18.8 5.6, 22 -1!, 25.2 5.6, 25.2 28'),
  ink('Oluk', YELLOW, '22 6.4, 22 26.6'),
  ink('Balçak', AMBER, '34 33.4*, 10 33.4*, 8.6 30*, 35.4 30*z'),
  ink('Kabza', RED, '20.4 35.4, 20.4 41', '23.6 35.4, 23.6 41'),
  ink('Topuz', YELLOW, circ(22, 44, 1.9)),
  ink('Alevler', RED, ...both('15.8 27, 12.6 22.4, 16 17.4, 12.8 12.4, 15.6 6')),
  ink('Dış alevler', AMBER, ...both('10.6 27, 7.2 22, 10 17, 7.6 13')),
];

/** A boot with a wing on its heel. */
const windBoot = (): TemplatePart[] => [
  ink('Koncun ağzı', YELLOW, '29.4 6.4*, 13.6 6.4*, 13.6 2.6*, 29.4 2.6*z'),
  ink('Çizme', AMBER, '28 8.8, 27.4 22, 31.4 27.8, 39.6 30, 43 34.2, 42.6 37.6*, 14.4 37.6*, 15.8 29, 15 8.8'),
  ink('Taban', RED, '14.4 40.4, 42.6 40.4'),
  ink('Bağcıklar', RED, '19 13.4, 24.4 13.4', '19.2 17.8, 24.2 17.8', '19.6 22.2, 24.6 22.6'),
  ink('Kanat', ICE, '12.6 14.4, 4 12, -4 3!, -1 14, 4.6 18.4, 12.8 19.6', '13 22.6, 4.4 22, -3.6 15.4!, -0.4 24.4, 5 27, 13.2 27.4'),
  ink('Rüzgâr', ICE, '-3 32.4, 8.6 32.4', '1 36.6, 10 36.6'),
];

/** Sand running through glass. */
const hourglass = (): TemplatePart[] => [
  ink('Çerçeve', AMBER, '35 4.4*, 9 4.4*, 9 0.8*, 35 0.8*z', '35 43.2*, 9 43.2*, 9 39.6*, 35 39.6*z', ...both('10.6 6.8, 10.6 37.2')),
  ink('Cam', ICE, ...both('14.4 6.8, 14.8 13, 20.2 20.2, 20.2 23.8, 14.8 31, 14.4 37.2')),
  ink('Üst kum', YELLOW, '26.4 13.4*, 17.6 13.4*, 22 19*z'),
  ink('Akan kum', YELLOW, '22 21.4, 22 28.6'),
  ink('Alt kum', YELLOW, '17 36.8, 19 33, 22 31, 25 33, 27 36.8'),
  ink('Geçen zaman', RED, ...both('6.6 16.6, 4.4 22, 6.6 27.4')),
];

/** A round flask with a heart glowing in it. */
const heartPotion = (): TemplatePart[] => [
  ink('Mantar', AMBER, '25.4 4.4*, 18.6 4.4*, 19.4 0.4*, 24.6 0.4*z'),
  ink('Şişe ağzı', ICE, '16.4 7, 27.6 7'),
  ink('Şişe', ICE, '18.6 9.4, 18.6 14.4, 11.4 19, 7 27, 9.6 36, 16.6 41, 27.4 41, 34.4 36, 37 27, 32.6 19, 25.4 14.4, 25.4 9.4'),
  ink('Kalp', RED, '22 36!, 13.8 28.4, 13.8 23.6, 17.6 21.4, 22 24.8*, 26.4 21.4, 30.2 23.6, 30.2 28.4z'),
  ink('Kabarcıklar', RED, dot(22, 18.6), dot(16.6, 37), dot(27.8, 36.8)),
  ink('Parıltı', YELLOW, ...both('5.6 15.4, 2 11.8', '3.4 25, -1.4 24.4', '5.4 35, 1.4 37.6')),
];

/** Crystals growing out of a rock. */
function crystals(): TemplatePart[] {
  const prism = (w: number, h: number, tip: number) => (x: number, y: number, deg: number) =>
    shift(`${-w} 0, ${-w} ${-h}*, 0 ${-h - tip}!, ${w} ${-h}*, ${w} 0`, x, y, 1, deg);
  const mid = prism(5, 25, 7.6);
  const side = prism(3.4, 13.4, 5.4);
  const small = prism(2.4, 6, 4);
  return [
    ink('Büyük kristal', ICE, mid(22, 35.4, 0)),
    ink('Yan kristaller', ICE, side(11.6, 37, -24), side(32.4, 37, 24), small(3.6, 40.6, -48), small(40.4, 40.6, 48)),
    ink('Damarlar', GREEN, '22 9.4, 22 34', ...[-24, 24].map((a) => shift('0 -14.4, 0 -2', a < 0 ? 11.6 : 32.4, 37, 1, a))),
    ink('Kaya', AMBER, '-1 46, 6 43.4, 14 41, 22 40, 30 41, 38 43.4, 45 46'),
    ink('Parıltı', YELLOW, '8 12, 4.6 8.6', '34 7.6, 37.4 4.2', '37.6 14.4, 42.4 13.4'),
  ];
}

/** An egg in its nest, and somebody looking out through the crack. */
const dragonEgg = (): TemplatePart[] => [
  ink('Yumurta', GREEN, '11.4 30.6, 9 21.6, 12.6 9.8, 22 1.4, 31.4 9.8, 35 21.6, 32.6 30.6'),
  ink('Çatlak', YELLOW, '11.8 17.6, 16.2 14.4*, 19.4 18.4*, 23.6 13.6*, 27.2 18.2*, 32 14.8'),
  ink('Göz', AMBER, '15.2 25!, 22 21, 28.8 25!, 22 29z'),
  ink('Göz bebeği', RED, '22 23, 22 27'),
  ink('Pullar', GREEN, '19 6.8, 22 9, 25 6.8', '14.6 11.4, 17.4 12.4, 19.4 10', '24.6 10, 26.6 12.4, 29.4 11.4'),
  ink('Yuva', AMBER, '1.6 31, 9.4 35.2, 22 36.8, 34.6 35.2, 42.4 31', '4.6 36, 12 40, 22 41.2, 32 40, 39.4 36', '10.4 43.4, 22 45, 33.6 43.4'),
  ink('Dallar', AMBER, '-2.4 36.6, 1.8 39.8', '46.4 36.6, 42.2 39.8'),
];

/** The evil eye bead as a shield. */
const evilEyeShield = (): TemplatePart[] => [
  ink('Kalkan', AMBER, circ(22, 22, 19)),
  ink('Mavi halka', ICE, circ(22, 22, 14.6, 45)),
  ink('Ak halka', YELLOW, circ(22, 22, 9.6, 135)),
  ink('İris', ICE, circ(22, 22, 5.2, 225)),
  ink('Göz bebeği', RED, dot(22, 22)),
  ink('Geri dönen bakışlar', RED, ...[-150, -120, -90, -60, -30].map((a) => shift('21.6 0, 26 0', 22, 22, 1, a))),
];

/** A gnarled staff holding a globe of light. */
const wizardStaff = (): TemplatePart[] => [
  ink('Asa', AMBER, '19.8 45, 20.8 36, 19.6 27, 20.6 20.4', '23.4 45, 24.2 36, 23.2 27, 23.6 20.4'),
  ink('Dallar', AMBER, ...both('18.4 18.4, 12.6 15, 11.4 8.4, 14.6 2.4, 19 0')),
  ink('Küre', ICE, circ(22, 9.6, 5.4)),
  ink('Kıvılcım', RED, circ(22, 9.6, 1.9)),
  ink('Işık', YELLOW, ...both('8.4 9.6, 4 9.6', '9.6 3.8, 5.8 1.4', '9.6 15.4, 5.8 17.8')),
  ink('Filiz', GREEN, '26.4 31.4, 29.4 29.4, 30.4 26', shift('0 0!, 2.8 -2, 6.4 0!, 2.8 2z', 32, 24.6, 1, -40), '17.4 37.6, 14.6 35.8, 13.6 32.4', shift('0 0!, 2.8 -2, 6.4 0!, 2.8 2z', 12, 31, 1, -140)),
];

/** A treasure chest that bites. */
const hungryChest = (): TemplatePart[] => [
  ink('Kapak', AMBER, '38 17*, 6 17*, 6 10.4, 11.4 4, 32.6 4, 38 10.4z'),
  ink('Gözler', YELLOW, ...both(circ(15.6, 10.8, 2.4))),
  ink('Dişler', ICE, '7 19.6, 10.6 24.6*, 14.4 19.8*, 18.2 24.6*, 22 19.8*, 25.8 24.6*, 29.6 19.8*, 33.4 24.6*, 37 19.6'),
  ink('Sandık', AMBER, '14.6 28, 5.4 28*, 6.8 42*, 37.2 42*, 38.6 28*, 27.4 28'),
  ink('Dil', RED, '16.8 27.4, 16.6 34, 21 39.4, 25.4 34, 25.2 27.4', '21 28, 21 33.6'),
  ink('Kilit', YELLOW, circ(32.2, 35, 1.9)),
  ink('Altınlar', YELLOW, dot(2, 39.6), dot(0, 43.6), dot(42.6, 43.6)),
];

/** A parchment with a rune only its writer can read. */
const runeScroll = (): TemplatePart[] => [
  ink('Merdaneler', AMBER, '37 5.4*, 7 5.4*, 7 1.4*, 37 1.4*z', '37 42.6*, 7 42.6*, 7 38.6*, 37 38.6*z'),
  ink('Parşömen', AMBER, ...both('10.4 7.8, 10.4 36.4')),
  ink('Rün', RED, '15.4 10.8, 22 17.4*, 28.6 10.8', '22 20.8, 22 33.4', '15.6 17, 15.6 24, 19.4 28.6', '28.4 17, 28.4 24, 24.6 28.6'),
  ink('Mühür', YELLOW, circ(15.6, 32.6, 1.7), circ(28.4, 32.6, 1.7)),
  ink('Büyü', ICE, ...both('5.6 14, 1.6 11.6', '5 22, 0.4 22', '5.6 30, 1.6 32.4')),
];

/** A twenty sided die showing its best side. */
const luckyDie = (): TemplatePart[] => [
  ink('Kenar', RED, '22 0.6*, 40.4 11*, 40.4 32.6*, 22 43*, 3.6 32.6*, 3.6 11*z'),
  ink('Ön yüz', AMBER, '22 9!, 35.2 30.6!, 8.8 30.6!z'),
  ink('Yan yüzler', AMBER, ...both('20 9.4, 6.4 12', '7.6 27.4, 5.6 14.6', '10.8 32.8, 20.6 40.2')),
  ink('Yirmi', YELLOW, ...word('20', 22, 21.6, 1.7, 0.95)),
];

/** A standing stone that hums at night. */
const runeStone = (): TemplatePart[] => [
  ink('Taş', ICE, '8.4 41.4, 9.6 24, 13 9.6, 19.6 2, 28 3.6, 33 13, 34.8 28, 36 41.4'),
  ink('Rün', GREEN, circ(21.4, 13.8, 3.6), '21.4 19.6, 21.4 35', '15.6 21.4, 15.6 26.6*, 18.8 29.8', '27.2 21.4, 27.2 26.6*, 24 29.8'),
  ink('Çimen', GREEN, '-1 44, 13.4 44', '30 44, 45 44', ...both('3.4 41.8, 1.4 37.8')),
  ink('Uğultu', YELLOW, ...both('4.6 27.4, 5.6 19.6', '0.6 26.6, 1.6 20.4')),
];

const item = maker('arena');

export const ARENA_RELICS: NeonTemplate[] = [
  item('kor-kilici', 'Kor Kılıcı', '🗡️', 'Kınına girmez, kınını yakar', emberBlade()),
  item('ruzgar-cizmesi', 'Rüzgâr Çizmesi', '👢', 'Teki bile yeter', windBoot()),
  item('kum-saati', 'Kum Saati', '⏳', 'Çevirmeden önce iyi düşün', hourglass()),
  item('can-iksiri', 'Can İksiri', '❤️', 'Son yudum en lazım olanı', heartPotion()),
  item('kristaller', 'Mağara Kristali', '💎', 'Karanlıkta kendi ışığını yakar', crystals()),
  item('ejder-yumurtasi', 'Ejder Yumurtası', '🥚', 'İçerideki uyanmış', dragonEgg()),
  item('nazar-kalkani', 'Nazar Kalkanı', '🧿', 'Kem göz geldiği yere döner', evilEyeShield()),
  item('buyucu-asasi', 'Büyücü Asası', '🪄', 'Hâlâ filiz veren bir dal', wizardStaff()),
  item('obur-sandik', 'Obur Sandık', '🧰', 'Önce eline bakar', hungryChest()),
  item('run-parsomeni', 'Rün Parşömeni', '📜', 'Yüksek sesle okuma', runeScroll()),
  item('sans-zari', 'Şans Zarı', '🎲', 'Yirmi yüz, tek istek', luckyDie()),
  item('run-tasi', 'Rün Taşı', '🪨', 'Kulağını daya, uğuldar', runeStone()),
];
