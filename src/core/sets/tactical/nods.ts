/**
 * What a Counter Strike player recognises at once: the code on the bomb, the price of the big rifle,
 * the plan that is always B. Own drawings of real equipment and situations, no art of the game.
 */
import type { NeonTemplate, TemplatePart } from '../../templates';
import { AMBER, GREEN, ICE, RED, YELLOW, circ, dot, ink, maker, rays, shift } from '../kit';
import { word } from '../letters';

/** Seven digits everybody knows without having been told. */
const planted = (): TemplatePart[] => [
  ink('Ekran', ICE, '46.6 21.4*, -2.6 21.4*, -2.6 9.4*, 46.6 9.4*z'),
  ink('7355608', RED, ...word('7355608', 22, 11.9, 1.5, 1)),
  ink('Tuşlar', GREEN, ...[0, 1, 2].flatMap((row) => [16, 22, 28].map((x) => dot(x, 28.4 + 5.6 * row)))),
  ink('Tuş takımı', ICE, '32.6 44*, 11.4 44*, 11.4 24.4*, 32.6 24.4*z'),
  ink('Kalıplar', AMBER, '7.6 44*, -2.6 44*, -2.6 24.4*, 7.6 24.4*z', '46.6 44*, 36.4 44*, 36.4 24.4*, 46.6 24.4*z', '0.4 31, 4.6 31', '0.4 37.4, 4.6 37.4', '39.4 31, 43.6 31', '39.4 37.4, 43.6 37.4'),
  ink('Lamba', RED, circ(22, 3.4, 2.2)),
  ink('Işık', YELLOW, ...rays(22, 3.4, 4.4, 8.2, -150, -120, -90, -60, -30)),
  ink('Kablolar', YELLOW, '-5 14, -8.4 19, -8.4 28, -5 33.6'),
  ink('Yeşil kablo', GREEN, '49 14, 52.4 19, 52.4 28, 49 33.6'),
];

/** There is only one plan. */
const rushB = (): TemplatePart[] => [
  ink('Rush', RED, ...word('RUSH', 18, -4, 3.4, 1.75)),
  ink('Bölge', ICE, circ(34, 29, 13)),
  ink('B', YELLOW, ...word('B', 34, 20.9, 0, 2.3)),
  ink('Oklar', AMBER, ...[0, 1, 2].map((i) => shift('0 0, 6 7*, 0 14', -4 + 7.4 * i, 22))),
  ink('Hız', GREEN, '-12 24.6, -6.4 24.6', '-15 29, -4 29', '-12 33.4, -6.4 33.4'),
];

/** One shot, and nothing left for next round. */
const bigRifle = (): TemplatePart[] => [
  ink('Kundak', GREEN, '38 19.4*, 38 25*, 17 26*, 14.4 35.6*, 9 35.6*, 8.4 27.4*, 2.6 28, -2.6 32.4*, -9 32.4*, -9 18.6*, 4 18.6, 10 19.4z', '-5.4 23, 1.4 23'),
  ink('Dürbün', ICE, '8 14.6*, 8 7*, 13.4 7, 17 9, 25 9, 29 6.4, 36 6.4*, 36 15.2*, 29 15.2, 25 12.8, 17 12.8, 13.4 14.6z'),
  ink('Namlu', ICE, '40.6 20.4, 57 20.4', '40.6 23, 57 23', '64 25*, 59.4 25*, 59.4 18.4*, 64 18.4*z'),
  ink('Şarjör', AMBER, '20.4 28, 20.4 33.4*, 28 33.4*, 28 27.6'),
  ink('Mekanizma', YELLOW, '14.6 16.8, 20.6 16.8'),
  ink('Awp', RED, ...word('AWP', 8.6, 40.6, 2.2, 1.25)),
  ink('4750', YELLOW, ...word('4750', 44, 40.6, 2.2, 1.25)),
];

/** The other classic: wood, steel, a curved magazine. */
const assaultRifle = (): TemplatePart[] => [
  ink('Dipçik', AMBER, '7 18.6*, 7 23.6*, -9 30*, -9 20.4*z'),
  ink('Gövde', ICE, '26.6 25*, 9.6 25*, 9.6 17.6*, 26.6 17.6*z'),
  ink('Kabza', AMBER, '10.6 27.2, 7.6 36.4*, 12 37.4*, 15 27.2'),
  ink('Tetik', ICE, '16.4 27, 16.4 31*, 21 31*, 21 27'),
  ink('Şarjör', RED, '22.8 27.2, 24 34.6, 29.6 42.4*, 34.4 38.8*, 30.4 33, 29 27.2'),
  ink('El kundağı', AMBER, '42 24.6*, 29.4 24.6*, 29.4 18.6*, 42 18.6*z'),
  ink('Gaz borusu', ICE, '29 15.8, 45 15.8'),
  ink('Namlu', ICE, '44.4 21.6, 57.6 21.6', '51.6 19.4, 53 13.4'),
  ink('Ateş', YELLOW, ...rays(58.6, 21.6, 1.6, 7, 0), ...rays(58.6, 21.6, 2.6, 7, -42, 42)),
  ink('Ak', RED, ...word('AK', 5, 43, 2.2, 1.25)),
  ink('2700', YELLOW, ...word('2700', 45, 43, 2.2, 1.25)),
];

/** A claw with a ring for the finger. */
const clawKnife = (): TemplatePart[] => [
  ink('Halka', YELLOW, circ(41, 4.4, 4.6)),
  ink('Kabza', RED, '35.6 6.6*, 40.6 11.6*, 36.4 18.6, 29.4 24.4*, 24.6 19*, 31 13.4z'),
  ink('Perçinler', YELLOW, dot(33.6, 13.6)),
  ink('Bıçak', ICE, '27.4 26.4*, 22.4 20.8*, 12.6 25, 6.8 32.6, 5.6 42, 12.6 52!, 11.6 43, 14 36, 19 30.6z'),
  ink('Oluk', ICE, '9.4 39.4, 11.4 33, 17 27.4'),
  ink('Parıltı', RED, '-4.6 30, -8.4 28', '-1.6 24, -4.4 21', '4.4 19.6, 3 15.8'),
  ink('Savruluş', GREEN, '18.4 46, 26.4 40, 32 32.4', '24.6 49, 34 41.6, 39.6 31.4'),
];

/** Twelve all, forty seconds. */
function scoreboard(): TemplatePart[] {
  const five = (x: number) => [0, 1, 2, 3, 4].map((i) => dot(x + 4.4 * i, 44.4));
  return [
    ink('Süre', RED, ...word('0:40', 22, -4.4, 1.7, 1.05)),
    ink('Çerçeve', GREEN, '7.4 5, 4.4 5*, 4.4 -6.4*, 39.6 -6.4*, 39.6 5*, 36.6 5'),
    ink('CT skoru', ICE, ...word('12', 6.6, 9.4, 3.6, 2.1)),
    ink('İki nokta', YELLOW, dot(22, 13.4), dot(22, 20.4)),
    ink('T skoru', AMBER, ...word('12', 37.4, 9.4, 3.6, 2.1)),
    ink('CT', ICE, ...word('CT', 6.4, 28.8, 2.8, 1.4)),
    ink('T', AMBER, ...word('T', 37.6, 28.8, 0, 1.4)),
    ink('CT oyuncuları', ICE, ...five(-2.4)),
    ink('T oyuncuları', AMBER, ...five(28.8)),
  ];
}

/** The real owner of the map. */
const helmetChicken = (): TemplatePart[] => [
  ink('Kask', GREEN, '8 9.4, 9 3.4, 15 0.4, 21 3.4, 22 9.4', '5 11.6, 25 11.6'),
  ink('Göz', YELLOW, dot(13.4, 15.8)),
  ink('Gaga', AMBER, '9 14.4, 3.6 17!, 9 19.6'),
  ink('Sakal', RED, '10.4 22, 8.4 25, 10.6 27.4, 12.8 25, 12.4 22'),
  ink('Gövde', ICE, '21 14, 21.4 19.4, 27 23.4, 34 21.6, 40.4 13.4!, 41 24, 36.6 33.6, 27 39, 17 36.6, 12.4 30'),
  ink('Kanat', ICE, '20 28, 24 32.6, 31 31, 34 25.6'),
  ink('Kuyruk', RED, '42.4 15, 47.4 11', '43 20, 49 18.4', '42.6 25, 48 25.6'),
  ink('Bacaklar', AMBER, '21.6 40.6, 21.6 47*, 16 47.4', '29.4 40.4, 29.4 47*, 23.8 47.4'),
  ink('Tüyler', YELLOW, '-4 30, -1.4 33.4', '-5.4 40, -1.6 38.4', '45 36, 48.4 39'),
];

const nod = maker('taktik');

export const CS_NODS: NeonTemplate[] = [
  nod('7355608', '7355608', '💣', 'Kuruldu, kırk saniyen var', planted()),
  nod('rush', 'RUSH B', '💨', 'Plan bu, başka plan yok', rushB()),
  nod('awp', 'AWP 4750', '🔭', 'Alırsan takım aç kalır', bigRifle()),
  nod('ak', 'AK 2700', '🔫', 'Tek kurşun yeter, otuz tane var', assaultRifle()),
  nod('karambit', 'Karambit', '🔪', 'Oyunda döner, duvarda durur', clawKnife()),
  nod('skor', 'CT 12 : 12 T', '⏱️', 'Son raunt, kırk saniye', scoreboard()),
  nod('tavuk', 'Kasklı Tavuk', '🐔', 'Haritanın asıl sahibi', helmetChicken()),
];
