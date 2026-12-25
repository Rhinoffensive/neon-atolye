/**
 * What a Shenzhen I/O player recognises at once: the city on the sign, four lines that blink an LED,
 * the three histograms after every job. Own drawings of situations, no art of the game.
 */
import type { NeonTemplate, TemplatePart } from '../../templates';
import { AMBER, GREEN, ICE, RED, YELLOW, both, circ, dot, ink, maker, rays, shift } from '../kit';
import { letters, word } from '../letters';

/** The name of the city, on a chip of its own. */
const shenzhen = (): TemplatePart[] => [
  ink(
    '深',
    RED,
    '0.6 1, 3.8 3.4',
    '-0.6 7, 2.8 9.4',
    '-0.4 18.4, 3.2 12.4',
    '6.6 5.2, 6.6 1.4*, 19 1.4*, 19 5.2',
    '10.6 4.4, 9.8 7, 7.2 8.8',
    '14.8 4.4, 14.8 8.2*, 18.8 8.2',
    '6.4 11.8, 11.6 11.8',
    '14 11.8, 19.2 11.8',
    '12.8 8.6, 12.8 20.4',
    '10.6 13.8, 9.2 16.4, 6 19.2',
    '15 13.8, 16.4 16.4, 19.6 19.2',
  ),
  ink('圳', RED, '23.4 6.6, 30.6 6.6', '27 0.8, 27 5.4', '27 7.8, 27 16.4', '23.4 19, 31 17', '34.4 2, 34.4 12, 32.8 19.6', '38.6 3.4, 38.6 16', '43 1.4, 43 20'),
  ink('I/O', YELLOW, ...word('I/O', 22, 26, 3.4, 1.6)),
  ink('Çip', ICE, '49 42*, -5 42*, -5 -3.4*, 49 -3.4*z'),
  ink('Bacaklar', GREEN, ...both('-12 3, -6.4 3', '-12 13.6, -6.4 13.6', '-12 24.2, -6.4 24.2', '-12 34.8, -6.4 34.8')),
];

/** Four lines, one light: on, wait, off, wait. */
function blink(): TemplatePart[] {
  const at = (row: number, text: string) => letters(text, 0, -2.4 + 10.6 * row, 1.5, 1.02);
  const on = at(0, 'MOV 1 P0');
  const off = at(2, 'MOV 0 P0');
  return [
    ink('Mov', ICE, ...on.slice(0, 3).flat(), ...off.slice(0, 3).flat()),
    ink('Değerler', YELLOW, ...on.slice(3).flat(), ...off.slice(3).flat()),
    ink('Slp', AMBER, ...at(1, 'SLP 1').flat(), ...at(3, 'SLP 1').flat()),
    ink('Kenar', GREEN, '-4.4 -3.4, -4.4 37.6', '-6.6 1.2, -11 1.2', '-6.6 11.8, -11 11.8', '-6.6 22.4, -11 22.4', '-6.6 33, -11 33'),
    ink('Yanan led', RED, circ(56, 2.4, 2.8), ...rays(56, 2.4, 4.8, 8.6, -120, -60, 0, 60, 120)),
    ink('Sönük led', ICE, circ(56, 23.6, 2.8)),
  ];
}

/** Cost, power, lines of code: everybody else did it cheaper. */
function histograms(): TemplatePart[] {
  const bars = [
    [7, 14, 20, 9],
    [12, 19, 9, 5],
    [5, 11, 18, 13],
  ];
  const panel = (i: number) => -3 + 22 * i;
  return [
    ink('Eksenler', ICE, ...bars.map((_, i) => shift('0 0, 0 26*, 17 26', panel(i), 2))),
    ink('Herkes', GREEN, ...bars.flatMap((b, i) => b.map((h, j) => `${panel(i) + 3.2 + 3.8 * j} 25.8, ${panel(i) + 3.2 + 3.8 * j} ${25.8 - h}`))),
    ink('Sen', RED, ...[3, 2, 3].map((j, i) => shift('-2.8 -3.4, 0 0*, 2.8 -3.4', panel(i) + 3.2 + 3.8 * j, 23.4 - bars[i][j]))),
    ink('Maliyet', YELLOW, circ(5.5, 37, 4.8), '3.6 34.4, 5.5 37*, 7.4 34.4', '5.5 38.4, 5.5 41.8'),
    ink('Güç', AMBER, '29.4 31.4, 24.6 37.4*, 30.4 37.4*, 25.6 43.4'),
    ink('Satır', ICE, '43 33, 53 33', '43 37, 50 37', '43 41, 52 41'),
  ];
}

/** A controller with its pins named, thinking of a number. */
const controller = (): TemplatePart[] => [
  ink('Gövde', ICE, '48 42*, -4 42*, -4 -2*, 48 -2*z', '18.4 0.4, 19.4 3, 22 4, 24.6 3, 25.6 0.4'),
  ink('P0 ve P1', AMBER, ...word('P0', 5.6, 3, 1.6, 1.05), ...word('P1', 4.6, 29.6, 1.6, 1.05)),
  ink('X0 ve X1', RED, ...word('X0', 38.6, 3, 1.6, 1.05), ...word('X1', 39.6, 29.6, 1.6, 1.05)),
  ink('Acc 42', YELLOW, ...word('ACC 42', 22, 16.2, 1.5, 1.08)),
  ink('Bacaklar', GREEN, ...both('-10 6.6, -5.4 6.6', '-10 33.2, -5.4 33.2')),
  ink('Hatlar', GREEN, '14.6 33.4, 18 33.4*, 18 29.6*, 22.4 29.6*, 22.4 33.4*, 26.6 33.4*, 26.6 29.6*, 30 29.6'),
];

/** The longest nap a program can order. */
const sleeping = (): TemplatePart[] => [
  ink('Çip', ICE, '37 28*, 7 28*, 7 7*, 37 7*z'),
  ink('Kapalı gözler', AMBER, ...both('11.6 14.4, 14.4 16.4, 17.2 14.4')),
  ink('Gülümseme', AMBER, '19 21.4, 22 23, 25 21.4'),
  ink('Gece takkesi', RED, '9.4 4.6, 13.4 -2.4, 23.4 -7.4, 35 -3!, 27.4 -1.4, 25.6 4.6z'),
  ink('Ponpon', YELLOW, circ(38.6, -1.4, 2)),
  ink('Bacaklar', GREEN, ...both('0 11, 4.6 11', '0 17.5, 4.6 17.5', '0 24, 4.6 24')),
  ink('Slp 999', AMBER, ...word('SLP 999', 22, 34, 1.7, 1.1)),
  ink('Horultu', YELLOW, '47 9, 51.4 9*, 47 14.4*, 51.4 14.4', '52 -3, 58 -3*, 52 3.6*, 58 3.6'),
];

/** The first job: it looks at you, that is all it does. */
const fakeCamera = (): TemplatePart[] => [
  ink('Gövde', ICE, '38 5*, 41.4 17.6*, 14 25*, 10.6 12.4*z', '15.6 14.6, 34.4 9.6'),
  ink('Mercek', AMBER, '8 13.4, 2.6 14.8*, 5.6 25.8*, 11 24.4'),
  ink('Askı', ICE, '30 23.6, 32.4 31*, 45 31', '47.4 24.6, 47.4 37.4'),
  ink('Kırmızı led', RED, dot(19.4, 19.4)),
  ink('Yanıp sönme', RED, '-3 14, -7.4 12.6', '-2.4 20, -7.4 20.6', '-0.4 25.6, -4.6 28'),
  ink('Sinyal', GREEN, '-8 35, -3 35*, -3 30.6*, 2.4 30.6*, 2.4 35*, 8 35*, 8 30.6*, 13.4 30.6*, 13.4 35*, 19 35'),
  ink('Sahte', YELLOW, ...word('SAHTE', 20, 41, 2.6, 1.2)),
];

const nod = maker('devre');

export const SHENZHEN_NODS: NeonTemplate[] = [
  nod('shenzhen', '深圳 I/O', '🏙️', 'Şehrin adı, çipin üstünde', shenzhen()),
  nod('blink', 'Dört Satır', '💡', 'Yak, bekle, söndür, bekle', blink()),
  nod('histogram', 'Üç Histogram', '📊', 'Biri hep senden ucuza yapmış', histograms()),
  nod('acc-42', 'ACC 42', '🔲', 'P0, P1, X0, X1 ve bir sayı', controller()),
  nod('slp-999', 'SLP 999', '😴', 'Bir program en çok bu kadar uyur', sleeping()),
  nod('sahte-kamera', 'Sahte Kamera', '📹', 'İlk iş: bakıyormuş gibi yap', fakeCamera()),
];
