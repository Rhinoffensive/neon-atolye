/**
 * Signs for the wall behind the desk: what players shout, press and win. All original drawings; the
 * words are the common talk of any team game.
 */
import type { NeonTemplate, TemplatePart } from '../../templates';
import { AMBER, GREEN, ICE, RED, YELLOW, both, circ, dot, ink, jag, maker, shift } from '../kit';
import { word } from '../letters';

/** Star with n points; the tips are cut, the notches bent. */
const star = (x: number, y: number, n: number, out: number, inn: number): string =>
  Array.from({ length: 2 * n }, (_, i) => {
    const a = (-90 + (i * 180) / n) * (Math.PI / 180);
    const r = i % 2 ? inn : out;
    return `${(x + r * Math.cos(a)).toFixed(2)} ${(y + r * Math.sin(a)).toFixed(2)}${i % 2 ? '*' : '!'}`;
  }).join(',') + 'z';

/** The word over the five rounds it took. */
const ace = (): TemplatePart[] => [
  ink('ACE', RED, ...word('ACE', 22, 4, 4.4, 2.2)),
  ink('Mermiler', YELLOW, ...[0, 1, 2, 3, 4].map((i) => shift('3.8 12*, 0 12*, 0 4.4, 1.9 0, 3.8 4.4z', 2.1 + 9 * i, 26))),
  ink('Kovan çizgisi', AMBER, '1 41.6, 43 41.6'),
];

/** Good game, said in a bubble. */
const goodGame = (): TemplatePart[] => [
  ink('Balon', ICE, '42 6, 38 1.4, 6 1.4, 2 6, 2 26, 6 31, 9.6 31.4*, 9.6 41!, 19.6 31.2*, 38 31, 42 26z'),
  ink('GG', YELLOW, ...word('GG', 22, 8.6, 5, 2.1)),
  ink('El', RED, '27 38, 31.4 42.4*, 40 34'),
];

/** Alone against five. */
function clutch(): TemplatePart[] {
  const head = (x: number, y: number) => [circ(x, y, 2), shift('-3.4 7.4, -2.6 4.4, 0 3.4, 2.6 4.4, 3.4 7.4', x, y)];
  return [
    ink('Bir', ICE, ...word('1', 7.4, 3, 0, 2.7)),
    ink('Karşı', AMBER, ...word('V', 21, 9, 0, 1.4)),
    ink('Beş', RED, ...word('5', 35.4, 3, 0, 2.7)),
    ink('Sen', ICE, ...head(5, 31)),
    ink('Onlar', RED, ...head(17, 31), ...head(24.6, 31), ...head(32.2, 31), ...head(39.8, 31), ...head(47.4, 31)),
    ink('Zemin', YELLOW, '0 41.6, 10 41.6', '13 41.6, 51.4 41.6'),
  ];
}

/** Everybody through the same door. */
const rush = (): TemplatePart[] => [
  ink('RUSH', RED, ...word('RUSH', 24, 10, 3.6, 1.75)),
  ink('Oklar', YELLOW, ...[0, 1, 2, 3, 4].map((i) => shift('0 0, 5 5*, 0 10', 3 + 9 * i, 28))),
  ink('Hız çizgileri', ICE, '-8 12, -3.4 12', '-11 16.4, -3.4 16.4', '-8 20.8, -3.4 20.8'),
  ink('Üst çizgi', AMBER, '2 5.4, 46 5.4'),
];

/** Two boards on one pole, the oldest question in the game. */
const crossroads = (): TemplatePart[] => [
  ink('A levhası', RED, '34 1*, 8 1*, 0 9.4*, 8 17.8*, 34 17.8*z'),
  ink('A', AMBER, ...word('A', 18, 4, 0, 1.6)),
  ink('B levhası', ICE, '10 21.4*, 36 21.4*, 44 29.8*, 36 38.2*, 10 38.2*z'),
  ink('B', YELLOW, ...word('B', 26, 24.2, 0, 1.6)),
  ink('Direk', AMBER, '20.4 40.6, 20.4 49', '23.6 40.6, 23.6 49'),
  ink('Çimen', GREEN, '9 50.4, 17 50.4', '27 50.4, 35 50.4'),
];

/** Four keys, one of them always held down. */
function moveKeys(): TemplatePart[] {
  const key = (x: number, y: number) => shift('6.4 13*, -6.4 13*, -6.4 0*, 6.4 0*z', x, y);
  return [
    ink('İleri tuşu', GREEN, key(22, 0)),
    ink('Tuşlar', ICE, key(6.6, 15.6), key(22, 15.6), key(37.4, 15.6)),
    ink('W', YELLOW, ...word('W', 22, 3.2, 0, 0.94)),
    ink('Harfler', AMBER, ...word('A', 6.6, 18.8, 0, 0.98), ...word('S', 22, 18.8, 0, 0.98), ...word('D', 37.4, 18.8, 0, 0.98)),
    ink('Boşluk tuşu', RED, '40 36.4*, 4 36.4*, 4 31.4*, 40 31.4*z'),
  ];
}

/** Gone for coffee. */
const away = (): TemplatePart[] => [
  ink('AFK', ICE, ...word('AFK', 22, 0, 4, 1.8)),
  ink('Fincan', AMBER, '8.6 27*, 29 27*, 27.6 37, 24.4 41.4*, 13.2 41.4*, 10 37z', '31.4 29.4, 36 29, 37 33, 33.4 36.8, 30.4 37.4'),
  ink('Buhar', RED, '15 24.6, 13.6 21.4, 16 18.6', '22.6 24.6, 21.2 21.4, 23.6 18.6'),
  ink('Uyku', YELLOW, jag('38 25, 42.4 25, 38 30, 42.4 30'), jag('43.4 16.6, 49.4 16.6, 43.4 23, 49.4 23')),
  ink('Tabak', AMBER, '6 44, 31.6 44'),
];

/** The cup everybody came for. */
const trophy = (): TemplatePart[] => [
  ink('Kupa', YELLOW, '34 1.4*, 10 1.4*, 10.6 12, 14 20.4, 22 24.6, 30 20.4, 33.4 12z'),
  ink('Kulplar', AMBER, ...both('7.8 4.6, 1.8 4.2, 0.4 10, 4 16.4, 11 19.4')),
  ink('Yıldız', RED, star(22, 11.4, 5, 7, 3.1)),
  ink('Ayak', YELLOW, ...both('20 27, 20 31.4, 16 34.8')),
  ink('Kaide', AMBER, '33 43*, 11 43*, 11 37*, 33 37*z'),
  ink('Defne', GREEN, ...both('8 40, 1 33.4, -1.4 24.4', '3.4 41, -0.4 43', '-1 36.4, -5 36.6', '-3 30.4, -6.4 28')),
];

/** A headset with its microphone down. */
const headset = (): TemplatePart[] => [
  ink('Bant', ICE, '5.4 20.4, 6.4 10.4, 13 2.6, 22 0, 31 2.6, 37.6 10.4, 38.6 20.4', '10 19, 11 12, 15.6 6.8, 22 4.8, 28.4 6.8, 33 12, 34 19'),
  ink('Kulaklıklar', RED, ...both('10.4 36, 4.4 36.6, 1 29.6, 4.4 22.8, 10.4 23.4z')),
  ink('Yastıklar', AMBER, ...both('13 22.4, 15.4 29.6, 13 37')),
  ink('Mikrofon kolu', ICE, '5.4 39, 8 43.4, 15.6 45'),
  ink('Mikrofon', GREEN, circ(19.4, 45, 2.1)),
  ink('Ses', YELLOW, '23.6 42.2, 24.8 45, 23.6 47.8', '27.4 40.6, 29.2 45, 27.4 49.4'),
];

/** A mouse caught in the middle of a double click. */
const mouse = (): TemplatePart[] => [
  ink('Fare', ICE, '22 5, 13.4 7.4, 9.4 15, 9.4 31, 13.6 40, 22 43.4, 30.4 40, 34.6 31, 34.6 15, 30.6 7.4z'),
  ink('Tekerlek', GREEN, '24 18.4*, 20 18.4*, 20 10.4*, 24 10.4*z'),
  ink('Tuş çizgisi', ICE, '11.8 21.6, 22 24, 32.2 21.6'),
  ink('Şimşek', YELLOW, '25.6 27, 18.8 32.6*, 25.4 32.6*, 19.4 38.6'),
  ink('Kablo', AMBER, '22 2.6, 20.6 -1, 24 -3.6, 22.8 -6.8'),
  ink('Tık tık', RED, '7.4 7, 3.6 3.4', '6 11.6, 1.2 10', '11.4 3.6, 9.4 -1'),
];

/** Three stripes and a star. */
const rank = (): TemplatePart[] => [
  ink('Yıldız', RED, star(22, 7.4, 5, 8.4, 3.6)),
  ink('Şeritler', YELLOW, '4 28, 22 18.4*, 40 28', '4 34.4, 22 24.8*, 40 34.4', '4 40.8, 22 31.2*, 40 40.8'),
  ink('Dallar', GREEN, ...both('9.6 18.6, 4.4 12.4, 4 4.4', '3.6 20, -0.8 17.4', '1.6 12.6, -2 8.6')),
  ink('Alt şerit', AMBER, '10.4 43.4, 22 37.4*, 33.6 43.4'),
];

/** One heart left out of three. */
const lastLife = (): TemplatePart[] => [
  ink('Dolu kalp', RED, '22 41!, 5 25, 4.6 13.6, 12.4 8, 22 15.6*, 31.6 8, 39.4 13.6, 39 25z'),
  ink('Yara bandı', AMBER, '30.8 21.6*, 17.4 31*, 13.6 25.6*, 27 16.2*z'),
  ink('Bandın delikleri', YELLOW, dot(22.2, 23.6)),
  ink('Boş kalpler', ICE, ...[11.4, 32.6].map((x) => shift('0 5!, -4.4 0.4, -4.2 -3, -2 -4.4, 0 -2.4*, 2 -4.4, 4.2 -3, 4.4 0.4z', x, 0))),
  ink('Nabız', GREEN, '-3 45.6, 12 45.6*, 15 41*, 19 49.4*, 22.6 45.6*, 47 45.6'),
];

const item = maker('taktik');

export const TACTICAL_SIGNS: NeonTemplate[] = [
  item('ace', 'ACE', '🅰️', 'Beş mermi, beş selam', ace()),
  item('gg', 'GG', '🤝', 'Kazansan da de, kaybetsen de', goodGame()),
  item('bire-bes', '1’e 5', '😤', 'Sakin ol, sadece beş kişi', clutch()),
  item('rush', 'RUSH', '💨', 'Plan bu, başka plan yok', rush()),
  item('yol-ayrimi', 'A mı B mi?', '🪧', 'Karar ver, süre işliyor', crossroads()),
  item('tuslar', 'Yön Tuşları', '⌨️', 'İleri hep basılı', moveKeys()),
  item('afk', 'AFK', '☕', 'İki dakikaya geliyorum (yarım saat)', away()),
  item('kupa', 'Şampiyonluk Kupası', '🏆', 'Rafın ortası boş kalmasın', trophy()),
  item('kulaklik', 'Kulaklık', '🎧', 'Ayak sesi soldan geliyor', headset()),
  item('fare', 'Oyuncu Faresi', '🖱️', 'Çift tıkta kıvılcım çıkar', mouse()),
  item('rutbe', 'Rütbe', '🎖️', 'Üç şerit, bir yıldız, çok uykusuz gece', rank()),
  item('son-can', 'Son Can', '❤️‍🩹', 'Bantladık, bir el daha', lastLife()),
];
