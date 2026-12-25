/**
 * What an Age of Empires 2 player recognises at once: the monk's chant, taunts by their number, the
 * race for houses. Own drawings of situations, no art of the game.
 */
import type { NeonTemplate, TemplatePart } from '../../templates';
import { AMBER, GREEN, ICE, RED, YELLOW, arc, both, circ, dot, ink, maker, mirrored, shift } from '../kit';
import { lettersAt, word } from '../letters';

/** A chanting monk, and a soldier who is halfway to the other side. */
function wololo(): TemplatePart[] {
  const pair = (...paths: string[]) => paths.flatMap((p) => [p, mirrored(p, 11)]);
  const chars = lettersAt('WOLOLO', 22.6, 38, 1.9, 1.1);
  return [
    ink('Keşişin başı', AMBER, '5.6 5, 11 2.4, 16.4 5', '4.4 11.6, 4.8 17.6, 7.6 22.4, 11 23.8, 14.4 22.4, 17.2 17.6, 17.6 11.6'),
    ink('Saç', ICE, ...pair('2.4 14, 1.4 9.4, 3.6 6')),
    ink('Gözler', YELLOW, ...pair('5.8 12, 7.7 10.4, 9.6 12')),
    ink('Ağız', RED, circ(11, 17.6, 1.9)),
    ink('Cübbe', AMBER, ...pair('-2.4 34.6, -0.8 28.6, 5.6 25.4'), '7 27, 11 32.4*, 15 27'),
    ink('Ses', YELLOW, arc(11, 14, 10.6, -28, 28), arc(11, 14, 13.4, -26, 26)),
    ink('Kırmızı yarısı', RED, '31.4 12, 32.4 6.4, 37.6 3', '27.6 14.4, 37.6 13.2', '32.2 17, 33 22.4, 37.6 25.6', dot(35, 18), '27.6 34.6, 29 29.6, 35.6 27.6'),
    ink('Mavi yarısı', ICE, '40 3, 45.2 6.4, 46.2 12', '40 13.2, 50 14.4', '40 25.6, 44.6 22.4, 45.4 17', dot(42.6, 18), '50 34.6, 48.6 29.6, 42 27.6'),
    ink('Wol', RED, ...chars.slice(0, 3).flat()),
    ink('Olo', ICE, ...chars.slice(3).flat()),
  ];
}

/** Taunt number eleven. */
const eleven = (): TemplatePart[] => [
  ink('Balon', ICE, '47 -7, 28 -7, 23.6 -2.6, 23.6 5.4, 27.4 9.6, 29.4 9.8*, 26.4 16.6!, 35.6 9.8*, 47 9.6, 51 5.4, 51 -2.6z'),
  ink('11', YELLOW, ...word('11', 36.6, -4.8, 4.4, 1.75)),
  ink('Yüz', AMBER, circ(12, 29, 14)),
  ink('Gözler', ICE, '3.4 21.4, 8.6 24.2*, 3.4 27', '20.6 21.4, 15.4 24.2*, 20.6 27'),
  ink('Kahkaha', RED, '3 31*, 21 31*, 18.4 37, 12 39.4, 5.6 37z'),
  ink('Dil', RED, '9.4 35.4, 12 34.2, 14.6 35.4'),
  ink('Gözyaşları', ICE, ...[-5.4, 29.4].map((x) => shift('0 -4!, 2 0.4, 0 2.8, -2 0.4z', x, 27))),
  ink('Tahta taç', YELLOW, '2.4 11.6, 0.6 3.6!, 6.4 8*, 11.4 1.6!, 16.4 7.6*, 20 5.4'),
];

/** Dark, Feudal, Castle, Imperial. */
const ages = (): TemplatePart[] => [
  ink('Çadır', AMBER, '-9.4 24, -2 10.4!, 5.4 24', '-5 24, -2 17.8*, 1 24'),
  ink('Ev', AMBER, '19.6 24*, 8.4 24*, 8.4 17*, 19.6 17*z'),
  ink('Çatı', RED, '5.8 16.4, 14 8*, 22.2 16.4'),
  ink('Kale', ICE, '24.4 24, 24.4 8.4*, 27.8 8.4*, 27.8 11.6*, 32.2 11.6*, 32.2 8.4*, 35.6 8.4*, 35.6 24', '28 24, 28 19.4, 30 17.2, 32 19.4, 32 24'),
  ink('Saray', YELLOW, '53 24*, 39 24*, 39 17.6*, 53 17.6*z', '40.4 15.6, 41.4 10.4, 46 7.4, 50.6 10.4, 51.6 15.6'),
  ink('Bayrak', RED, '46 5.4, 46 -1.4*, 51.4 0.6'),
  ink('Çağlar', ICE, '-2 28.6, -2 35.6', '12.8 28.6, 12.8 35.6', '15.2 28.6, 15.2 35.6', '27.6 28.6, 27.6 35.6', '30 28.6, 30 35.6', '32.4 28.6, 32.4 35.6'),
  ink('Son çağ', YELLOW, '42.4 28.6, 42.4 35.6', '44.6 28.6, 47.2 35.6*, 49.8 28.6'),
  ink('İlerleme', GREEN, '-9.4 40.6, 48.6 40.6', '46.4 36.8, 52.4 40.6*, 46.4 44.4'),
];

/** Two hundred souls and one roof. */
function fullHouse(): TemplatePart[] {
  const guest = (x: number, y: number) => [circ(x, y, 2), shift('-3.6 7.6, -2.8 4.6, 0 3.4, 2.8 4.6, 3.6 7.6', x, y)];
  return [
    ink('Çatı', RED, '1.4 15.4, 22 -1.6*, 42.6 15.4', '8.4 14.4, 22 3.2*, 35.6 14.4'),
    ink('Baca', AMBER, '32.6 3.4, 32.6 -3.4*, 37.4 -3.4*, 37.4 7.4'),
    ink('Duvarlar', AMBER, '6 17, 6 33.4', '38 17, 38 33.4'),
    ink('Çatı katı', YELLOW, circ(22, 10.6, 2)),
    ink('Pencereler', ICE, '16 26*, 9 26*, 9 18.4*, 16 18.4*z', '35 26*, 28 26*, 28 18.4*, 35 18.4*z'),
    ink('Kapı', ICE, '18.4 33.4, 18.4 18.4*, 25.6 18.4*, 25.6 33.4'),
    ink('İçeridekiler', YELLOW, dot(12.5, 22.2), dot(31.5, 22.2), dot(22, 22.6), dot(22, 27.8)),
    ink('Dışarıda kalanlar', GREEN, ...guest(-1.4, 25.8), ...guest(45.4, 25.8)),
    ink('200/200', RED, ...word('200/200', 22, 37.6, 1.7, 1.05)),
  ];
}

/** The oldest trick for a quick start: run, and hope the others are awake. */
const boarLure = (): TemplatePart[] => [
  ink('Köylü', GREEN, circ(0, 7, 2.6), '0.6 11.6, 3.6 21', '1 13.4, -4.6 16.6*, -9 13.4', '3 13.4, 8.4 15.6*, 7.4 20.4', '3.2 23.4, -2.6 27.4*, -1 34.4', '5.2 23.2, 10.4 28*, 16.4 27'),
  ink('Hasır şapka', YELLOW, '-6.4 4.4, 0 2.6, 6.4 4.4', '-2.6 0.8, 0 -1.2, 2.6 0.8'),
  ink('Domuz', AMBER, '38 9.6, 46.6 10, 54 15, 55.4 22.6, 51 28.6, 41 30, 34 28.6, 29.4 26.4, 21.4 26*, 21.4 20.6*, 28 18.4, 32.6 13.4z', '34.6 10, 34.4 5!, 39 7.4', '43.6 14.6, 45.4 19, 43.8 24.4'),
  ink('Bacaklar', AMBER, '35 31.6, 30.6 35.6*, 26 34.6', '39.6 32.4, 37.4 38.4', '49.6 31.4, 54.4 35.4*, 52.4 40', '45.8 32.2, 48 37.6'),
  ink('Diken', RED, '43 7.4, 42.6 3', '47.4 7.6, 48.4 3.4', '51.6 9.8, 54 6.2', '55 13, 58.4 10.4'),
  ink('Öfkeli göz', RED, dot(34.6, 18.6)),
  ink('Diş', ICE, '28.4 28.6, 25.4 31, 21.6 30, 19 26'),
  ink('Kuyruk', AMBER, '57.4 20, 60.6 18, 60.4 14'),
  ink('Toz', ICE, '24 41.4, 42 41.4', '56 41.4, 62 41.4', '-9 37.4, 9 37.4', '59 36.6, 61.6 34, 65 36'),
];

/** The map everybody asks for. */
const arabia = (): TemplatePart[] => [
  ink('Güneş', RED, '14.8 5.4, 16.6 0.6, 22 -1.8, 27.4 0.6, 29.2 5.4', '22 -4.4, 22 -8.2', '13.4 -1.4, 10.6 -4', '30.6 -1.4, 33.4 -4'),
  ink('Bir', ICE, ...word('1', 10.4, 8.6, 0, 1.9)),
  ink('Karşı', YELLOW, ...word('V', 22, 10.6, 0, 1.5)),
  ink('Bire', RED, ...word('1', 33.6, 8.6, 0, 1.9)),
  ink('Arabia', AMBER, ...word('ARABIA', 22, 26.4, 2.1, 1.15)),
  ink('Gövdeler', AMBER, ...both('-6.4 38, -5 28, -6 17.4')),
  ink('Palmiyeler', GREEN, ...both('-7.4 15.4, -11 14.8, -14 18.6', '-7 13.4, -9.6 9, -13.8 8.6', '-5 13, -3.4 8.4, 0.6 7.4', '-4.4 15.2, -0.6 14.8, 2 18.4')),
  ink('Kum', YELLOW, '-14 41, -4 38.8, 8 41.4, 22 38.4, 36 41.4, 48 38.8, 58 41'),
];

const nod = maker('orta');

export const AGE_NODS: NeonTemplate[] = [
  nod('wololo', 'Wololo', '🧙‍♂️', 'Yarısı ikna oldu bile', wololo()),
  nod('on-bir', '11', '😂', 'On bir yaz, gerisini herkes duyar', eleven()),
  nod('cag-atla', 'Çağ Atla', '⏫', 'Karanlıktan İmparatorluğa dört adım', ages()),
  nod('nufus', '200/200', '🏠', 'Nüfus dolu, ev lazım', fullHouse()),
  nod('domuz-cekme', 'Domuz Çekme', '🐗', 'Köylü önde, domuz arkada, okçular nerede?', boarLure()),
  nod('arabia', '1v1 Arabia', '🌴', 'Sadece bir el daha, sonra yatıyorum', arabia()),
];
