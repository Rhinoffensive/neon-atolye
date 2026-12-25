/**
 * What an Ultima Online player knows by heart, as signs: an emblem of our own (U and O around an ankh,
 * not the logo of the game), words of power and what everybody shouted at the bank.
 */
import type { NeonTemplate, TemplatePart } from '../../templates';
import { AMBER, GREEN, ICE, RED, YELLOW, arc, both, circ, dot, ink, maker, r2, shift } from '../kit';
import { word } from '../letters';

const EIGHT = [0, 1, 2, 3, 4, 5, 6, 7];

/** U and O beside an ankh, inside a ring of eight virtues. */
const emblem = (): TemplatePart[] => [
  ink('Halka', AMBER, ...EIGHT.map((i) => arc(22, 22, 25, 45 * i - 83, 45 * i - 52))),
  ink('Sekiz erdem', GREEN, ...EIGHT.map((i) => dot(r2(22 + 25 * Math.cos((i * Math.PI) / 4)), r2(22 + 25 * Math.sin((i * Math.PI) / 4))))),
  ink(
    'Ankh',
    YELLOW,
    '19.6 19.8*, 15.8 13.4, 15.4 7.4, 22 2, 28.6 7.4, 28.2 13.4, 24.4 19.8*, 30.8 18.6*, 30.8 25*, 24.6 23.8*, 25.8 42*, 18.2 42*, 19.4 23.8*, 13.2 25*, 13.2 18.6*z',
    '22 16.4!, 19.5 11.2, 19.4 8.4, 22 6, 24.6 8.4, 24.5 11.2z',
  ),
  ink('Yakut', RED, dot(22, 21.8)),
  ink('U ve O', ICE, ...word('U', 5.4, 15.9, 0, 1.75), ...word('O', 38.4, 15.9, 0, 1.75)),
];

/** The words that take you home, over the stone that knows where that is. */
const recall = (): TemplatePart[] => [
  ink('Kal Ort Por', RED, ...word('KAL ORT', 22, -6, 1.9, 1.05), ...word('POR', 22, 3.2, 1.9, 1.05)),
  ink('Rün taşı', ICE, '10.6 38.4, 7.4 29.4, 11 20, 20 14.6, 31.4 16.4, 37 25, 34.8 35.6, 24.6 42z'),
  ink(
    'İşaret',
    YELLOW,
    Array.from({ length: 13 }, (_, i) => {
      const a = ((i * 55 - 60) * Math.PI) / 180;
      const r = 1.6 + 0.62 * i;
      return `${r2(22.2 + r * Math.cos(a))} ${r2(28.4 + r * Math.sin(a))}`;
    }).join(','),
  ),
  ink('Oklar', GREEN, '6 42, 0.8 35, 0.4 25.6, 3.6 18.4', '-0.4 21, 4.4 16.6*, 6.8 22.4', '38 15, 43.4 22, 43.8 32, 40.4 40', '44.6 37.4, 39.8 41.8*, 37.4 36'),
];

/** A mage and the last words his target hears. */
const corpPor = (): TemplatePart[] => [
  ink('Corp Por', RED, ...word('CORP POR', 22, -3.4, 1.9, 1.05)),
  ink('Şapka', ICE, '14.6 24.6, 18.4 14, 26.6 8.6!, 27 16, 29.6 24.6', '7.4 28.4, 14 26.8, 22 26.4, 30 26.8, 36.6 28.4'),
  ink('Şapka bandı', YELLOW, '17.6 21.8, 22 21, 26.6 21.8'),
  ink('Gözler', YELLOW, ...both(dot(17.8, 31))),
  ink('Sakal', ICE, '12.4 31, 13.6 38.4, 22 47!, 30.4 38.4, 31.6 31', '16 37, 19 35.2, 22 37*, 25 35.2, 28 37', '22 39.6, 22 43.6'),
  ink('Burun', AMBER, '20.8 29.6, 20 33, 22 34, 24 33, 23.2 29.6'),
  ink('Kollar', AMBER, ...both('11 45, 5.6 40.4, 3.4 33')),
  ink('Şimşekler', YELLOW, ...both('3 30, -0.6 23.4*, 5.2 21*, 1.4 13.4')),
  ink('Kıvılcımlar', ICE, ...both('-3.4 31.4, -6.8 33.6', '-4.4 20, -7.8 18.6', '7.4 15.4, 10.4 13.2')),
];

/** Two hands, one heart, seven letters. */
const inMani = (): TemplatePart[] => [
  ink('In Mani', YELLOW, ...word('IN MANI', 22, -3.4, 2.2, 1.15)),
  ink('Kalp', RED, '22 33.4!, 11 22.6, 11 15.4, 16.4 12, 22 16.8*, 27.6 12, 33 15.4, 33 22.6z'),
  ink('Nabız', ICE, '14.6 21.4, 18.4 21.4*, 20.8 17.8*, 23.4 25.4*, 25.8 21.4*, 29.4 21.4'),
  ink('Eller', AMBER, ...both('-0.4 22.6, 2.6 30.4, 10 35, 18.4 38.4, 20.6 42, 20.6 45.6', '3.6 21.4, 6.4 28, 13.4 31.6', '4 35.4, 8.4 40.4, 9.4 45.6')),
  ink('Şifa', GREEN, ...both('5.4 9.4, 5.4 19', '0.6 14.2, 4.2 14.2', '6.6 14.2, 10.2 14.2')),
];

/** The shout that brings two halberds at once. */
function guards(): TemplatePart[] {
  const halberd = (x: number) => ({
    shaft: [`${x} 13.4, ${x} 45.4`],
    blade: [`${x - 1.6} 17.4, ${x - 5} 16.4, ${x - 8.4} 12!, ${x - 9.4} 19.8, ${x - 8.4} 27.6!, ${x - 5} 23.2, ${x - 1.6} 22.2`, `${x - 2} 11.4, ${x} 5.6!, ${x + 2} 11.4`, `${x + 1.6} 17.4, ${x + 5} 19.8*, ${x + 1.6} 22.2`],
  });
  const h = halberd(1.6);
  return [
    ink('Guards!', RED, ...word('GUARDS!', 22, -4.4, 2.1, 1.15)),
    ink('Miğfer', ICE, '12.6 32, 12.6 19.4, 16 12.6, 22 10.6, 28 12.6, 31.4 19.4, 31.4 32, 22 38.4!z', '22 13.4, 22 21'),
    ink('Göz yarığı', YELLOW, ...both('15.4 23, 20.6 24.6')),
    ink('Nefes delikleri', ICE, ...both('16 28.6, 19.6 30')),
    ink('Omuzlar', ICE, ...both('5.6 45.4, 7 40.4, 13.4 37.2')),
    ink('Pelerin', RED, ...both('10.8 45.4, 14.8 42, 20.6 41.2')),
    ink('Sap', AMBER, ...both(...h.shaft)),
    ink('Baltalar', ICE, ...both(...h.blade)),
  ];
}

/** What stood on the chat line of every bank. */
function bankMacro(): TemplatePart[] {
  const head = (x: number, y: number) => [circ(x, y, 2.2), shift('-4 8.4, -3 5.2, 0 4, 3 5.2, 4 8.4', x, y)];
  return [
    ink('Vendor', ICE, ...word('VENDOR', 22, -4, 2, 1.1)),
    ink('Buy', AMBER, ...word('BUY', 5, 7, 2, 1.1)),
    ink('Bank', YELLOW, ...word('BANK', 35, 7, 2, 1.1)),
    ink('Guards', RED, ...word('GUARDS', 22, 18, 2, 1.1)),
    ink('Balon', GREEN, '-6 23, -6 28.6*, 15 28.6*, 18.6 34.4!, 22.4 28.6*, 50 28.6*, 50 23'),
    ink('Banka kuyruğu', AMBER, ...head(18.6, 38.4)),
    ink('Kalabalık', ICE, ...head(3.8, 38.4), ...head(33.4, 38.4)),
  ];
}

/** The language of the dead. */
const ghostTalk = (): TemplatePart[] => [
  ink('OoOoO', AMBER, circ(4.4, -1.4, 3.2), circ(13, 0, 1.9), circ(22, -1.4, 3.2), circ(31, 0, 1.9), circ(39.6, -1.4, 3.2)),
  ink('Hayalet', ICE, '10.4 47, 6.4 41.6, 8.6 33, 9.6 20, 14 11.4, 22 8, 30 11.4, 34.4 20, 35.4 33, 37.6 41.6, 33.6 47*, 28.6 42.4, 24.4 47.4*, 19.4 42.4, 15 47.4*z'),
  ink('Yüz', YELLOW, ...both(circ(17.4, 19.6, 1.9))),
  ink('Ağız', RED, '22 24.4, 19.9 26.6, 19.9 30, 22 32.2, 24.1 30, 24.1 26.6z'),
  ink('Eller', ICE, ...both('6.6 30.4, 0.6 28.4, -1 23.4', '3.4 26, 3.8 22')),
  ink('Ankh', YELLOW, '47 23!, 43.8 18.4, 44 14.6, 47 12.8, 50 14.6, 50.2 18.4z', '42.4 25, 51.6 25', '47 26.8, 47 38'),
];

const sign = maker('uo');

export const UO_SIGNS: NeonTemplate[] = [
  sign('amblem', 'UO Amblemi', '☥', 'Kendi çizimimiz: U, O, ankh ve sekiz erdem', emblem()),
  sign('kal-ort-por', 'Kal Ort Por', '🪨', 'Recall: rün taşı yolu bilir', recall()),
  sign('corp-por', 'Corp Por', '⚡', 'Energy Bolt: duyduysan geç kaldın', corpPor()),
  sign('in-mani', 'In Mani', '❤️', 'Heal: iki el, bir kalp', inMani()),
  sign('guards', 'Guards!', '🛡️', 'Şehirde tek kelime yeter', guards()),
  sign('banka', 'Vendor Buy Bank Guards', '🏦', 'Banka önünün resmî dili', bankMacro()),
  sign('ooooo', 'OoOoO', '👻', 'Tercümesi: biri beni diriltsin', ghostTalk()),
];
