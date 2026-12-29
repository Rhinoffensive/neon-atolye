import type { NeonTemplate, TemplatePart } from '../../templates';
import { AMBER, GREEN, ICE, RED, YELLOW, both, ink } from '../kit';
import { around, bird, pens, strokes, type Level } from './levels';

type Drawn = Record<Level, TemplatePart[]>;

/** Hair instead of feathers, the nose at the tip of the bill. */
function kiwi(): Drawn {
  const body =
    '56.6 24.4, 55 21, 52 19.2, 48 19, 42 19.8, 37.4 19.6, 33.6 17.6, 29 15.8, 23.6 15.6, 17 17.4, 11.4 21, 7.6 26.2, 5.6 32.2, 6 37.6, 8.6 41.6, 13.6 43.8, 20 43.8, 27.4 42.4, 34 39.6, 40.4 36.4, 46 33, 51 30.8, 55.4 29.4';
  const bill = '58.2 26.8, 62 31.4, 66 36.8, 69.4 43';
  const legs = ['19.4 46.4, 18.4 51.6, 19.8 57.6*, 28.4 58.6', '29 45, 30.4 50.4, 32.4 55*, 41 55.8'];
  const sade = pens(38, 37, 0.6);
  const orta = pens(38, 37, 0.78);
  const full = pens(38, 37, 0.95);
  return {
    sade: [
      ink('Gövde', AMBER, ...sade.z(body)),
      ink('Gaga', ICE, ...sade.z(bill)),
      ink('Bacaklar', YELLOW, ...sade.z(...legs)),
      ink('Tüyler', AMBER, ...sade.z('17.6 23.6, 13.4 31.6', '27 23, 22.4 31.4', '36.4 25.4, 31.4 32.8')),
    ],
    orta: [
      ink('Gövde', AMBER, ...orta.z(body)),
      ink('Göz', ICE, ...orta.z('51 23.4, 53.2 23.6')),
      ink('Gaga', ICE, ...orta.z(bill, '57 30.4, 60 33.8, 62.6 37.4')),
      ink('Bacaklar', YELLOW, ...orta.z(...legs)),
      ink('Tüyler', AMBER, ...orta.z(...strokes(-3.4, 5.6, '15.4 21.6', '22 20', '28.6 20.4', '35 23.2', '41.4 23.8', '47.6 24'), ...strokes(-2.8, 5.8, '11.8 31', '18.4 30.2', '25 30.2', '31.6 31.4'))),
      ink('Yer', GREEN, ...orta.z('10 62.6, 20 61.8, 30 62.6, 40 61.6, 52 62.4')),
    ],
    detayli: [
      ink('Gövde', AMBER, ...full.z(body)),
      ink('Göz', ICE, ...full.z('51 23.2, 53.2 23.4')),
      ink('Gaga', ICE, ...full.z(bill, '57 30.2, 60 33.6, 62.8 37.4')),
      ink('Tüyler', AMBER, ...full.z(...strokes(-2.2, 3.5, '15.6 20.8', '20.4 19.4', '25.2 19', '30 20', '34.6 22.2', '39.2 23.4', '43.8 23.2', '48.2 23'), ...strokes(-1.8, 3.7, '11.4 34.8', '16.2 34.6', '21 34.4', '25.8 34.4', '30.6 34.2', '35.4 33.4'))),
      ink('Uzun tüyler', YELLOW, ...full.z(...strokes(-2, 3.6, '12.2 27.2', '17 26.6', '21.8 26.2', '26.6 26.4', '31.4 27.4', '36.2 28.6', '41 28.6', '45.8 28'))),
      ink('Bacaklar', YELLOW, ...full.z(...legs)),
      ink('Koru', GREEN, ...full.z('70 60.6, 75.4 50, 78 38, 78 25, 75.6 14, 69 7.6, 61.8 9, 58.8 15, 62 20.4, 67.6 19.8, 69.6 15, 66.4 12.6')),
      ink('Yer', GREEN, ...full.z('8 62.8, 18 62, 28 62.8, 38 61.8, 48 62.6, 60 61.6')),
    ],
  };
}

/** The fantail that follows walkers through the bush for the insects they stir up. */
function fantail(): Drawn {
  // back and belly run on into the outer feathers of the fan
  const back = '14.6 44, 17 42.2, 18.4 40, 21 38.8, 23.6 39.8, 27 40.4, 29.8 38.4, 29 33.8, 24 25.8, 13.4 12.6';
  const belly = '17 45.8, 20 47.6, 24.4 48.6, 30 48, 35 45, 39 40.4, 44.4 33, 57 18.6';
  const wing = '23.6 44, 28.4 44.2, 33 41.8, 36.4 37.4';
  const at = around(33, 37);
  const fan = (r0: number, r1: number, ...as: number[]) => as.map((a) => `${at(a, r0)}, ${at(a, r1)}`);
  const sade = pens(34, 30, 0.8);
  const orta = pens(34, 30, 0.98);
  const full = pens(34, 30, 1.05);
  const seven = [244, 254.5, 265, 275.5, 286, 296.5, 307];
  return {
    sade: [
      ink('Sırt ve kuyruk', AMBER, ...sade.z(back)),
      ink('Göğüs ve kuyruk', AMBER, ...sade.z(belly)),
      ink('Yelpaze', ICE, ...sade.z(...fan(9, 31, 250, 267, 284, 301))),
      ink('Kanat', AMBER, ...sade.z(wing)),
      ink('Dal', GREEN, ...sade.z('8 53, 18 52, 30 52.8, 42 54.4')),
    ],
    orta: [
      ink('Sırt ve kuyruk', AMBER, ...orta.z(back)),
      ink('Göğüs ve kuyruk', AMBER, ...orta.z(belly)),
      ink('Yelpaze', ICE, ...orta.z(...fan(9, 31.5, 246, 260, 274, 288, 302))),
      ink('Kaş', ICE, ...orta.z('18.8 42.8, 20.8 42.2')),
      ink('Kanat', AMBER, ...orta.z(wing, '31 45.4, 34.4 43.2')),
      ink('Bacaklar', ICE, ...orta.z('25.6 51, 26 53', '30.4 50.6, 31 52.8')),
      ink('Dal', GREEN, ...orta.z('6 55.6, 16 54.8, 28 55.2, 40 57, 50 56')),
    ],
    detayli: [
      ink('Sırt ve kuyruk', AMBER, ...full.z('14.6 44, 17 42.2, 18.4 40, 21 38.8, 23.6 39.8, 27 40.4, 29.8 38.4, 29 33.8, 24 25.8, 15.6 15.4')),
      ink('Göğüs ve kuyruk', AMBER, ...full.z('17 45.8, 20 47.6, 24.4 48.6, 30 48, 35 45, 39 40.4, 44.4 33, 54.6 21.4')),
      ink('Yelpaze', ICE, ...full.z(...fan(9, 27.6, ...seven))),
      ink('Tüy uçları', YELLOW, ...full.z(...seven.map((a) => `${at(a - 3, 30.4)}, ${at(a, 30.8)}, ${at(a + 3, 30.4)}`))),
      ink('Kaş', ICE, ...full.z('18.8 42.8, 20.8 42.2')),
      ink('Kanat', AMBER, ...full.z(wing)),
      ink('Bacaklar', ICE, ...full.z('25.6 51, 26 53', '30.4 50.6, 31 52.8')),
      ink('Dal', GREEN, ...full.z('2 55.8, 14 54.8, 28 55.2, 40 57, 54 55.4')),
      ink('Yapraklar', GREEN, ...full.z('46 53.4, 48.4 49.4', '51 53.2, 54.6 50.4', '6 53, 4 49')),
      ink('Böcekler', YELLOW, full.ring(8.4, 38), full.ring(3.4, 32)),
    ],
  };
}

/** Two white tufts at the throat, a kōwhai tree in flower. */
function tui(): Drawn {
  const back = '49.4 7, 47 4.8, 43.6 3.8, 40 4.6, 36.6 7, 32.4 9.4, 27 11, 21.6 13.4, 17.2 17.6, 13 23.4, 8.6 29.8';
  const breast = '43.4 20.6, 41 24, 37 27.2, 32 30, 27.6 32.2';
  const bill = ['51.6 7.4, 55 8.4, 57.8 10.8, 59.2 14.4', '49.6 10.8, 53 11.2, 55.6 13.4'];
  const flower = (x: number, y: number) => `${x - 1.8} ${y}, ${x - 2.6} ${y + 4}, ${x} ${y + 7.4}, ${x + 2.6} ${y + 4}, ${x + 1.8} ${y}`;
  const sade = pens(29, 29, 0.74);
  const orta = pens(29, 29, 0.9);
  const full = pens(29, 29, 1.04);
  return {
    sade: [
      ink('Sırt', GREEN, ...sade.z(back)),
      ink('Göğüs', GREEN, ...sade.z(breast)),
      ink('Gaga', ICE, ...sade.z(...bill)),
      ink('Beyaz tutam', ICE, sade.ring(47.2, 16)),
      ink('Kanat', ICE, ...sade.z('35.6 14.6, 33.6 20.6, 25.4 27, 10 33.6')),
      ink('Kuyruk', GREEN, ...sade.z('11 36.6, 5.6 42.2, 0.4 48.6', '17.6 36.6, 12.4 44, 7 51.6')),
      ink('Dal', AMBER, ...sade.z('21.6 38.6, 28 37, 36 38.6, 45 42.6')),
      ink('Kōwhai çiçeği', YELLOW, ...sade.z(flower(37, 43.2))),
    ],
    orta: [
      ink('Sırt', GREEN, ...orta.z(back)),
      ink('Göğüs', GREEN, ...orta.z(breast)),
      ink('Göz', ICE, ...orta.z('43.6 8.4, 45.6 8.6')),
      ink('Gaga', ICE, ...orta.z(...bill)),
      ink('Beyaz tutam', ICE, orta.ring(47, 16)),
      ink('Yaka', ICE, ...orta.z('40 9.4, 41.6 15', '36.2 11.4, 37.8 16.6')),
      ink('Kanat', ICE, ...orta.z('36 20.4, 32.6 24, 25 28, 10 34', '26 17, 31.6 16.6')),
      ink('Kuyruk', GREEN, ...orta.z('11 36.8, 5.6 42.4, 0.4 48.8', '14.4 37.4, 9.4 43.8, 3.8 50.6', '18 37.8, 13 44.8, 7.4 52.4')),
      ink('Dal', AMBER, ...orta.z('21.6 38.8, 28 37.2, 36 38.8, 47 43.8')),
      ink('Kōwhai çiçekleri', YELLOW, ...orta.z(flower(34, 42.4), flower(42.4, 46))),
    ],
    detayli: [
      ink('Sırt', GREEN, ...full.z(back)),
      ink('Göğüs', GREEN, ...full.z(breast)),
      ink('Göz', ICE, ...full.z('43.6 8.2, 45.6 8.4')),
      ink('Gaga', ICE, ...full.z(...bill)),
      ink('Beyaz tutam', ICE, full.ring(47, 16)),
      ink('Yaka', ICE, ...full.z('41 11, 42.6 15.6', '37.8 11.4, 39.6 17', '34.6 12.8, 36.2 17.6')),
      ink('Kanat', ICE, ...full.z('36.4 21.2, 33 24.8, 25.4 28.6, 10.4 34.4', '26.6 17, 32.4 16.8')),
      ink('Kanat parıltısı', ICE, ...full.z('30.4 20.8, 24.4 23.8, 17.6 26.4', '26 20.6, 21.4 22.4')),
      ink('Bacaklar', ICE, ...full.z('29.8 33.8, 29.8 35.4')),
      ink('Kuyruk', GREEN, ...full.z('11 37.2, 5.6 42.8, 0.4 49.2', '14.4 37.8, 9.4 44.2, 3.8 51', '18 38.2, 13 45.2, 7.4 52.8')),
      ink('Dal', AMBER, ...full.z('21.6 39.6, 28 38, 36 39.4, 46 43.2, 57 44.2')),
      ink('Kōwhai çiçekleri', YELLOW, ...full.z(flower(33.4, 43.2), flower(41.8, 45.8), flower(51, 47.4))),
      ink('Yapraklar', GREEN, ...full.z('45 39.4, 46.6 35.6', '50 40.4, 52.6 37', '55 40.8, 58.2 38.4')),
    ],
  };
}

/** Red shield, red stilts, always on the move. */
function pukeko(): Drawn {
  const back = '18.8 27, 21.2 29.4, 22.2 32.8, 23.6 35.8, 26.6 36.4, 30.6 35, 36 35.6, 43 38.4, 49 41, 57.4 41.8';
  const front = '14.8 35.4, 15.4 38.4, 16.4 42, 19.4 46.4, 24 50.2, 30 52.6, 37 53, 43 51.6, 48 49, 53.4 46';
  const legs = ['33 55.8, 34 61, 33.2 68, 31.6 75.6*, 21.4 77.6', '40 55.4, 44.2 60.4, 44.6 69.4*, 35.8 71.6'];
  const sade = pens(34, 53, 0.64);
  const orta = pens(34, 53, 0.82);
  const full = pens(34, 53, 0.96);
  return {
    sade: [
      ink('Gaga', RED, ...sade.z('17 26.6, 12.6 28.8, 7.8 34', '16 30.4, 12.4 33.8')),
      ink('Sırt', ICE, ...sade.z(back)),
      ink('Göğüs', ICE, ...sade.z(front)),
      ink('Kanat', ICE, ...sade.z('25 41, 30.6 45, 38 46.4, 46 45')),
      ink('Bacaklar', RED, ...sade.z(...legs)),
    ],
    orta: [
      ink('Gaga', RED, ...orta.z('17 26.4, 12.6 28.6, 7.6 34', '15.6 30, 12 33.6')),
      ink('Göz', RED, ...orta.z('17.8 31, 19.4 32')),
      ink('Sırt', ICE, ...orta.z(back)),
      ink('Göğüs', ICE, ...orta.z(front)),
      ink('Kanat', ICE, ...orta.z('24.6 40.6, 29.6 45, 37 47, 47 45.4', '30 39.4, 35.6 42.4, 43.4 42.8')),
      ink('Bacaklar', RED, ...orta.z(...legs)),
      ink('Arka parmaklar', RED, ...orta.z('35.4 76.8, 39.6 78', '47.6 70.6, 51 72.4')),
      ink('Su', ICE, ...orta.z('12 81.6, 20 80.8, 28 81.6', '42 80.6, 50 79.8, 58 80.6')),
    ],
    detayli: [
      ink('Gaga', RED, ...full.z('17 26.4, 12.6 28.6, 7.6 34', '15.6 30, 12 33.6')),
      ink('Göz', RED, ...full.z('18 31, 19.4 32')),
      ink('Sırt', ICE, ...full.z(back)),
      ink('Göğüs', ICE, ...full.z(front, '18.4 39.6, 20.6 43.4')),
      ink('Kanat', ICE, ...full.z('24.6 40.6, 29.6 45, 37 47, 47 45.4', '30 39.4, 35.6 42.4, 43.4 42.8', '25.4 46.2, 31 49, 38 49.8')),
      ink('Kuyruk altı', YELLOW, ...full.z('50.4 44, 55.4 44')),
      ink('Bacaklar', RED, ...full.z(...legs)),
      ink('Arka parmaklar', RED, ...full.z('35.4 76.8, 39.6 78', '47.6 70.6, 51 72.4')),
      ink('Sazlar', GREEN, ...full.z('5 77, 4 62, 5.4 47', '-1.6 77, -1 66, -3.4 56', '61.6 76, 62.6 58, 61 38.6', '66.6 76, 66.4 64, 69 54')),
      ink('Saz başları', AMBER, ...full.z('5.8 44, 6.6 37.4', '60.6 35.6, 60 29')),
      ink('Su', ICE, ...full.z('10 80.4, 17 79.6, 24 80.4', '42 78.6, 49 77.8, 56 78.6')),
    ],
  };
}

/** The big pigeon with the white apron, full of miro berries. */
function kereru(): Drawn {
  const back = '15.6 7.6, 18 5.6, 21 5.4, 24 7, 26.2 10.6, 27 14.6, 29.4 17.4, 34 18.8, 39 22, 43 27, 46 33, 48 40, 50.2 51, 51.4 62';
  const throat = '16.2 11.6, 17.8 14.2, 16.6 17.8, 15.6 22, 15.6 25.4';
  const belly = '15.8 28.6, 17.4 35, 20.2 41, 24.6 46, 30 48.4, 35.8 49';
  const bib = '18.6 27.4, 23 26.8, 27.2 24.8, 29.8 21.4';
  const sade = pens(31, 34, 0.64);
  const orta = pens(31, 34, 0.8);
  const full = pens(31, 34, 0.9);
  return {
    sade: [
      ink('Sırt', GREEN, ...sade.z(back)),
      ink('Gerdan', GREEN, ...sade.z(throat)),
      ink('Önlük', ICE, ...sade.z(bib)),
      ink('Göğüs', ICE, ...sade.z(belly)),
      ink('Gaga', RED, ...sade.z('13.8 9, 10.6 11.4')),
      ink('Kanat', GREEN, ...sade.z('32.4 23, 33.6 28.4, 37.4 33, 41.4 38.4, 44.6 45.4')),
      ink('Kuyruk', GREEN, ...sade.z('38.6 52, 40.4 62.6')),
      ink('Dal', AMBER, ...sade.z('6 55.4, 16 53.6, 26 53, 34.4 54')),
    ],
    orta: [
      ink('Sırt', GREEN, ...orta.z(back)),
      ink('Gerdan', GREEN, ...orta.z(throat)),
      ink('Göz', RED, ...orta.z('18.8 9, 20.8 9.2')),
      ink('Önlük', ICE, ...orta.z(bib)),
      ink('Göğüs', ICE, ...orta.z(belly)),
      ink('Gaga', RED, ...orta.z('13.8 9, 10.6 11.4')),
      ink('Kanat', GREEN, ...orta.z('32.4 23, 33.6 28.4, 37.4 33, 41.4 38.4, 44.6 45.4', '36.4 24.4, 38.4 28.6, 42 33')),
      ink('Ayaklar', RED, ...orta.z('25 50.6, 25.4 52.6', '30.4 52, 30.8 54')),
      ink('Kuyruk', GREEN, ...orta.z('38.6 52, 40.4 62.6', '44.4 50.6, 45.8 62')),
      ink('Dal', AMBER, ...orta.z('2 58, 14 56.4, 26 56, 35 57.4')),
      ink('Miro yemişleri', RED, orta.ring(5, 52), orta.ring(11, 50)),
    ],
    detayli: [
      ink('Sırt', GREEN, ...full.z(back)),
      ink('Gerdan', GREEN, ...full.z(throat, '21 12.4, 21.6 16.4')),
      ink('Göz', RED, ...full.z('18.8 9, 20.8 9.2')),
      ink('Gaga', RED, ...full.z('13.8 9, 10.6 11.4')),
      ink('Önlük', ICE, ...full.z(bib)),
      ink('Göğüs', ICE, ...full.z(belly)),
      ink('Göğüs tüyleri', ICE, ...full.z('20.4 31.4, 21.6 35', '25 29.6, 26.2 33.4', '25 37.4, 27 41', '29.6 34.6, 31.6 38.4', '31.6 41.6, 34.6 44.4')),
      ink('Kanat', GREEN, ...full.z('32.4 23, 33.6 28.4, 37.4 33.4, 41.4 38.8, 44.4 46')),
      ink('Kanat tüyleri', AMBER, ...full.z('36 22.8, 37.4 26.6, 40 29.8', '39.4 26, 41.4 30.6, 43.4 34.4', '42.8 37.4, 45 42.4')),
      ink('Ayaklar', RED, ...full.z('25 51, 25.4 53', '30.4 52.4, 30.8 54.4')),
      ink('Kuyruk', GREEN, ...full.z('38.6 52, 40.4 62.6', '44.4 50.6, 45.8 62')),
      ink('Dal', AMBER, ...full.z('-6 57.4, 4 58, 14 57, 26 56.8, 35.4 58.2')),
      ink('Yapraklar', GREEN, ...full.z('-4.6 54.4, -4 50', '1 54.6, 1.4 50.4')),
      ink('Miro yemişleri', RED, full.ring(7, 53), full.ring(12.8, 52), full.ring(4.4, 46.6)),
    ],
  };
}

/** The mountain parrot: a long hooked bill, and red under the wing as soon as it is raised. */
function kea(): Drawn {
  const crown = '13.2 12.4, 14.8 8.8, 18.2 6.6, 22.4 6.6, 25.6 9, 26.6 12.8';
  const bill = '11.6 14.2, 7.8 15.6, 5.2 19, 4.8 23.6, 6.8 28.4';
  const lower = '13 19.4, 10.4 20.4, 9.6 23.4';
  const belly = '15.6 21.6, 16.6 25, 15.4 29.4, 15.4 34.4, 17.6 39.6, 21.6 43.8, 27 46.4, 33 46.8';
  const lead = '28.8 16.4, 29.4 9.6, 33 3.2, 39 -1.6, 47 -4.2, 56 -4.4';
  const trail = '45.6 11.6, 43.6 17.8, 43.8 25';
  const tail = ['42.6 28.6, 45.4 34.6, 49.6 41, 55 47.6', '36.6 44, 41.6 47.4, 48.6 53.6'];
  const fingers = ['58 -0.8, 50 1.2', '57 3.6, 49.4 5', '54.6 8, 47.8 8.6'];
  const sade = pens(31, 25, 0.68);
  const orta = pens(31, 25, 0.86);
  const full = pens(31, 25, 0.86);
  return {
    sade: [
      ink('Baş', GREEN, ...sade.z(crown)),
      ink('Göz', YELLOW, sade.ring(18.8, 14)),
      ink('Gaga', ICE, ...sade.z(bill)),
      ink('Göğüs', GREEN, ...sade.z(belly)),
      ink('Kanat', GREEN, ...sade.z(`${lead}!, 50.6 4, 45.6 11, 43.6 18, 43.8 25`)),
      ink('Kırmızı kanat altı', RED, ...sade.z('33 19, 33.2 12.6, 36.6 6.8, 43 2.6', '38 22.4, 38 16, 41.6 10.4')),
      ink('Kuyruk', GREEN, ...sade.z(...tail)),
      ink('Kaya', AMBER, ...sade.z('12 53.6, 19 51.6, 27 51.8, 35 54.4')),
    ],
    orta: [
      ink('Baş', GREEN, ...orta.z(crown)),
      ink('Göz', YELLOW, orta.ring(18.6, 13.4)),
      ink('Gaga', ICE, ...orta.z(bill, lower)),
      ink('Göğüs', GREEN, ...orta.z(belly)),
      ink('Kanat', GREEN, ...orta.z(lead, trail)),
      ink('Kanat telekleri', YELLOW, ...orta.z(...fingers)),
      ink('Kırmızı kanat altı', RED, ...orta.z('32.6 19, 32.8 12.6, 36 6.8, 42 2.4, 46.6 0.6', '36.4 21.4, 36.4 15.4, 39.4 9.8, 44.4 5.6', '40 24.2, 40 18.4, 42 13.4')),
      ink('Omuz', GREEN, ...orta.z('25.6 21.4, 24.4 27, 26.6 32.6, 31.4 36.6')),
      ink('Kuyruk', GREEN, ...orta.z(...tail)),
      ink('Bacaklar', AMBER, ...orta.z('24.6 47.6, 24.4 49.4', '30 49, 30 50.8')),
      ink('Kaya', AMBER, ...orta.z('10 55.4, 18 52.8, 28 53.8, 37 56')),
    ],
    detayli: [
      ink('Baş', GREEN, ...full.z(crown)),
      ink('Göz', YELLOW, full.ring(18.6, 13.4)),
      ink('Gaga', ICE, ...full.z(bill, lower)),
      ink('Göğüs', GREEN, ...full.z(belly)),
      ink('Göğüs pulları', AMBER, ...full.z('20.4 23.4, 20.2 26.6', '19.6 30.6, 20.2 34', '23.4 36.8, 25.4 39.8', '29 40.6, 32.2 42.2')),
      ink('Kanat', GREEN, ...full.z(lead, trail)),
      ink('Kanat telekleri', YELLOW, ...full.z(...fingers)),
      ink('Kırmızı kanat altı', RED, ...full.z('32.6 19, 32.8 12.6, 36 6.8, 42 2.4, 46.6 0.6', '36.4 21.4, 36.4 15.4, 39.4 9.8, 44.4 5.6', '40 24.2, 40 18.4, 42 13.4')),
      ink('Omuz', GREEN, ...full.z('25.6 21.4, 24.4 27, 26.6 32.6, 31.4 36.6')),
      ink('Sırt tüyleri', AMBER, ...full.z('30 24.4, 29.8 28.6, 32.4 32.4', '35 26.4, 35.4 31, 38.4 35', '39.6 30, 41 35.4, 44.4 39.8')),
      ink('Kuyruk', GREEN, ...full.z(...tail)),
      ink('Kuyruk tüyleri', YELLOW, ...full.z('43.4 43, 50.4 49.6')),
      ink('Bacaklar', AMBER, ...full.z('24.6 47.6, 24.4 49.4', '30 49, 30 50.8')),
      ink('Kaya', AMBER, ...full.z('8 55.6, 17 53, 28 54, 38 56.4')),
      ink('Güney Alpleri', ICE, ...full.z('-11 54, -5 46.4*, -1.6 49.4*, 4.8 40.4*, 11.4 48.8', '56 41.4, 60.6 35.6*, 65.4 41.8*, 68.6 39*, 74.6 47')),
    ],
  };
}

/** The small owl that calls its own name at night: ru-ru. */
function ruru(): Drawn {
  const outline = '13.6 47, 9.6 41, 7.6 34, 8 27, 10.4 21.4, 10 14.6, 12.6 9, 17.2 6.2, 22 5.6, 26.8 6.2, 31.4 9, 34 14.6, 33.6 21.4, 36 27, 36.4 34, 34.4 41, 30.4 47';
  const brow = '13.4 10.6, 18 10.8, 20.8 14.2, 21 18.4';
  const sade = pens(22, 32, 0.76);
  const orta = pens(22, 32, 0.92);
  const full = pens(22, 32, 0.92);
  return {
    sade: [
      ink('Gövde', AMBER, ...sade.z(outline)),
      ink('Gözler', YELLOW, sade.circle(16, 16.4, 2.5), sade.circle(28, 16.4, 2.5)),
      ink('Kaşlar', ICE, ...both(...sade.z(brow))),
      ink('Kanatlar', AMBER, ...both(...sade.z('13.4 27, 12.6 33, 14.6 39.4'))),
      ink('Dal', GREEN, ...sade.z('2 50.6, 12 51.4, 22 50.8, 32 51.4, 42 50')),
      ink('Kuyruk', AMBER, ...sade.z('18 54.4, 18.4 61.4*, 25.6 61.4*, 26 54.4')),
    ],
    orta: [
      ink('Gövde', AMBER, ...orta.z(outline)),
      ink('Gözler', YELLOW, orta.circle(16, 16.4, 2.5), orta.circle(28, 16.4, 2.5)),
      ink('Kaşlar', ICE, ...both(...orta.z(brow))),
      ink('Kanatlar', AMBER, ...both(...orta.z('12 26, 11.6 33.4, 14.6 41'))),
      ink('Göğüs benekleri', ICE, ...both(...orta.z(...strokes(0, 3, '18.6 26.6', '16.4 32', '18.8 37.4'))), ...orta.z(...strokes(0, 3, '22 32', '22 42.2'))),
      ink('Dal', GREEN, ...orta.z('2 50.6, 12 51.4, 22 50.8, 32 51.4, 42 50')),
      ink('Kuyruk', AMBER, ...orta.z('18 54.4, 18.4 61.4*, 25.6 61.4*, 26 54.4')),
    ],
    detayli: [
      ink('Gövde', AMBER, ...full.z(outline)),
      ink('Gözler', YELLOW, full.circle(16, 16.4, 2.5), full.circle(28, 16.4, 2.5)),
      ink('Kaşlar', ICE, ...both(...full.z(brow))),
      ink('Kanatlar', AMBER, ...both(...full.z('12 26, 11.4 33.4, 14.6 41.4'))),
      ink('Göğüs benekleri', ICE, ...both(...full.z(...strokes(0, 2.2, '18.8 25.4', '15.6 29.6', '18.8 33.8', '16.8 38'))), ...full.z(...strokes(0, 2.2, '22 29.6', '22 38', '22 22.6'))),
      ink('Pençeler', YELLOW, ...both(...full.z('16.4 47, 16.4 48.6', '19.4 46.4, 19.4 48'))),
      ink('Dal', GREEN, ...full.z('-6 50.4, 4 51.6, 14 52, 24 51.6, 36 52.2, 48 50.6')),
      ink('Kuyruk', AMBER, ...full.z('18 55, 18.4 61.4*, 25.6 61.4*, 26 55')),
      ink('Yapraklar', GREEN, ...full.z('-3.4 47.4, -2.6 43', '43 48.4, 44.6 44.4', '38 55.2, 40.6 58.8')),
      ink('Hilal', YELLOW, ...full.z('47.6 5.6, 43.4 9, 42 14.8, 43.4 20.6, 47.6 24', '49 8.4, 46.8 14.8, 49 21.2')),
      ink('Güney Haçı', ICE, full.ring(-3, 6), full.ring(-8.6, 13), full.ring(1.8, 11.6), full.ring(-4.4, 23.4)),
    ],
  };
}

/** The yellow-eyed penguin, home from the sea in the evening. */
function hoiho(): Drawn {
  // the back runs on into the flipper it holds out behind
  const back = '25.8 11.2, 23.6 8.8, 20.4 8.4, 17.4 10.4, 16 14.2, 15.8 19, 13.6 24.6, 9.4 30.8, 4.4 37.6, -0.8 45.4*, 8.4 43.4, 13.4 38.4, 17.4 32';
  const rump = '8.6 48.4, 7.2 53, 5.8 58, 1.2 63.6';
  const front = '25 18.8, 27.8 23.2, 30 29, 31.4 36, 31.2 44, 29.8 52, 27.2 58.8, 23 64';
  const sade = pens(17, 39, 0.64);
  const orta = pens(17, 39, 0.8);
  const full = pens(17, 39, 0.81);
  return {
    sade: [
      ink('Sırt ve yüzgeç', ICE, ...sade.z(back)),
      ink('Kuyruk', ICE, ...sade.z(rump)),
      ink('Karın', ICE, ...sade.z(front)),
      ink('Sarı bant', YELLOW, ...sade.z('24.4 13.4, 21.4 13.6, 19.4 16.6')),
      ink('Gaga', RED, ...sade.z('27.8 13.2, 31 14, 34.4 16.6')),
      ink('Ayaklar', RED, ...sade.z('9 66.6, 17 69.2', '20.6 67.2, 29 69.2')),
    ],
    orta: [
      ink('Sırt ve yüzgeç', ICE, ...orta.z(back)),
      ink('Kuyruk', ICE, ...orta.z(rump)),
      ink('Karın', ICE, ...orta.z(front)),
      ink('Göz', RED, ...orta.z('21.4 12, 23.4 12')),
      ink('Sarı bant', YELLOW, ...orta.z('24.8 14.8, 21.4 14.8, 19.2 17.6')),
      ink('Gaga', RED, ...orta.z('27.8 12.4, 31 13.2, 34.4 15.8', '27.4 15.6, 30.4 16.6')),
      ink('Göğüs çizgisi', ICE, ...orta.z('22.6 20.6, 21.6 26.6, 20.6 33.4, 17.4 39.6, 13 45')),
      ink('Ayaklar', RED, ...orta.z('9 66.6, 17 69.2', '20.6 67.2, 29 69.2')),
      ink('Kıyı', AMBER, ...orta.z('0 71.8, 10 72.8, 20 72.6, 34 73.4')),
    ],
    detayli: [
      ink('Sırt ve yüzgeç', ICE, ...full.z(back)),
      ink('Kuyruk', ICE, ...full.z(rump)),
      ink('Karın', ICE, ...full.z(front)),
      ink('Göz', RED, ...full.z('21.4 12, 23.4 12')),
      ink('Sarı bant', YELLOW, ...full.z('24.8 14.8, 21.4 14.8, 19.2 17.6')),
      ink('Gaga', RED, ...full.z('27.8 12.4, 31 13.2, 34.4 15.8', '27.4 15.6, 30.4 16.6')),
      ink('Göğüs çizgisi', ICE, ...full.z('22.6 20.6, 21.6 26.6, 20.6 33.4, 17.4 39.6, 13 45')),
      ink('Sırt tüyleri', GREEN, ...full.z('17.6 23, 16 27.6', '11.8 33.6, 8.6 38.4', '11.6 49, 10.6 54.6')),
      ink('Göğüs tüyleri', ICE, ...full.z(...strokes(0, 2.6, '26 30.4', '24 37.6', '26.6 44.4', '20.4 46', '23.4 53', '16.4 55'))),
      ink('Ayaklar', RED, ...full.z('9 66.6, 17 69.2', '20.6 67.2, 29 69.2')),
      ink('Kıyı', AMBER, ...full.z('-16 72.4, -6 71.6, 6 72.6, 20 72.4, 33 73.2')),
      ink('Harakeke', GREEN, ...full.z('-9 68.4, -9.4 56, -7 43', '-12.4 68.6, -14 58, -18.4 48.6', '-5 68, -3.4 60.6')),
      ink('Deniz', ICE, ...full.z('38.6 67, 45 66, 51 67, 57 66', '42 61.6, 48 60.6, 54 61.6')),
      ink('Akşam güneşi', YELLOW, ...full.z('41.4 56, 43.4 50.6, 48.6 48.6, 53.4 51, 55 56')),
    ],
  };
}

/** Gone since 1907; the long curved bill is the hen's. */
function huia(): Drawn {
  const back = '8.6 27.6, 11 26, 14.4 26, 17.6 27.4, 21 28.8, 28 29, 34 30, 41 33, 47 37, 53.4 42.4';
  const breast = '9.8 34.6, 12.6 36.6, 16 40, 21 44.4, 27 47.2, 34 48.8, 40 48.8';
  const bill = '6.8 28.8, 1.4 28.8, -3.4 31, -7 35.4';
  const sade = pens(26, 48, 0.62);
  const orta = pens(26, 48, 0.82);
  const full = pens(26, 48, 1);
  return {
    sade: [
      ink('Sırt', GREEN, ...sade.z(back)),
      ink('Göğüs', GREEN, ...sade.z(breast)),
      ink('Gaga', ICE, ...sade.z(bill)),
      ink('Yanak', AMBER, sade.ring(13.4, 32)),
      ink('Kanat', ICE, ...sade.z('22.6 34.4, 29 39.4, 37 42.4, 46 43.4')),
      ink('Kuyruk', GREEN, ...sade.z('41.4 51.6, 45.4 62.6', '48.6 48, 56.4 58.6')),
      ink('Kuyruk bandı', ICE, ...sade.z('47 66.4, 52.6 66, 58.6 61.6')),
      ink('Dal', AMBER, ...sade.z('10 63.6, 18 59, 28 57, 36.6 57')),
    ],
    orta: [
      ink('Sırt', GREEN, ...orta.z(back)),
      ink('Göğüs', GREEN, ...orta.z(breast)),
      ink('Gaga', ICE, ...orta.z(bill)),
      ink('Yanak', AMBER, orta.ring(13, 32.4)),
      ink('Kanat', ICE, ...orta.z('22.6 34.4, 29 39.4, 37 42.4, 46 43.4', '28 33.6, 35 37.4, 44 39.6')),
      ink('Kuyruk', GREEN, ...orta.z('41.4 51.6, 45.4 62.6', '45 50, 50.6 61.4', '48.6 48, 56.4 58.6')),
      ink('Kuyruk bandı', ICE, ...orta.z('47 66.4, 52.6 66, 58.6 61.6')),
      ink('Bacaklar', ICE, ...orta.z('28.4 50, 24.6 55.4', '35.4 51.4, 35 56')),
      ink('Dal', AMBER, ...orta.z('10 64.6, 18 60, 28 58.4, 37.6 59')),
    ],
    detayli: [
      ink('Sırt', GREEN, ...full.z(back)),
      ink('Göğüs', GREEN, ...full.z(breast)),
      ink('Göz', ICE, ...full.z('10.6 29.2, 12.6 29.2')),
      ink('Gaga', ICE, ...full.z(bill, '6.4 31.4, 2 31.4, -1.4 33')),
      ink('Yanak', AMBER, full.circle(13.8, 33, 1.6)),
      ink('Kanat', ICE, ...full.z('22.6 34.4, 29 39.4, 37 42.4, 46 43.4', '27 33, 34.4 37, 44 39.8', '33.6 32.8, 40 35.8, 46.4 38.4')),
      ink('Göğüs tüyleri', ICE, ...full.z('18.4 36, 20.6 39', '22.6 40.4, 26 43', '29.4 43.8, 33.4 45.4')),
      ink('Kuyruk', GREEN, ...full.z('41 51.6, 45 62.6', '44.4 50, 49.4 61.6', '47.4 48.4, 53.4 60', '50 46.6, 57 57.6')),
      ink('Kuyruk bandı', ICE, ...full.z('46 65.8, 52.4 65, 59 60.2', '48.6 69.2, 54.8 67.8, 61 63')),
      ink('Bacaklar', ICE, ...full.z('28.4 50, 24.6 55.4', '35.4 51.4, 35 56')),
      ink('Dal', AMBER, ...full.z('2 67.6, 10 63.6, 18 60, 28 58.4, 38 59.4')),
      ink('Yapraklar', GREEN, ...full.z('5 62.6, 1.6 58.4', '10.4 60, 8.6 55', '20 63.4, 25 66.4')),
      ink('Hinau yemişleri', RED, full.ring(30.6, 62.8), full.ring(35.4, 63.8), full.ring(15.4, 56)),
    ],
  };
}

export const NEW_ZEALAND_BIRDS: NeonTemplate[] = [
  ...bird('kivi', 'Kivi', '🐦', kiwi(), {
    sade: ['Armut gövde, uzun gaga', 7, 1.6],
    orta: ['Saç gibi tüyleriyle', 17, 3.25],
    detayli: ['Açılan eğrelti filizinin (koru) altında', 30, 5.375],
  }),
  ...bird('piwakawaka', 'Pīwakawaka', '🐦', fantail(), {
    sade: ['Sırtı ve karnı yelpazesine uzanır', 8, 2.375],
    orta: ['Beyaz kaşı ve beş tüyüyle dalda', 13, 3.5],
    detayli: ['Uçları kıvrık yelpaze, önünde böcekler', 26, 4.9],
  }),
  ...bird('tui', 'Tūī', '🐦', tui(), {
    sade: ['Boğazında beyaz tutam, altında kōwhai çiçeği', 10, 2.025],
    orta: ['Dantel yakasıyla', 16, 3.075],
    detayli: ['Çiçek açmış kōwhai dalında', 24, 4.45],
  }),
  ...bird('pukeko', 'Pūkeko', '🐦', pukeko(), {
    sade: ['Kızıl alın, kızıl uzun bacaklar', 7, 1.55],
    orta: ['Suda yürürken', 13, 2.625],
    detayli: ['Raupō sazlığında', 22, 4.8],
  }),
  ...bird('kereru', 'Kererū', '🕊️', kereru(), {
    sade: ['Beyaz önlüklü iri güvercin', 8, 1.65],
    orta: ['Miro yemişlerinin yanında', 15, 2.65],
    detayli: ['Göğüs ve kanat tüyleriyle, yemişli dalda', 26, 3.95],
  }),
  ...bird('kea', 'Kea', '🦜', kea(), {
    sade: ['Kanadının altı kırmızı', 11, 2.175],
    orta: ['Kayanın üstünde, telekleri sarı', 19, 3.55],
    detayli: ['Arkasında Güney Alpleri', 29, 5.05],
  }),
  ...bird('ruru', 'Ruru', '🦉', ruru(), {
    sade: ['Beyaz kaşlar, sarı gözler', 9, 2.325],
    orta: ['Benekli göğsüyle', 17, 3.45],
    detayli: ['Hilalin ve Güney Haçı yıldızlarının altında', 33, 4.8],
  }),
  ...bird('hoiho', 'Hoiho', '🐧', hoiho(), {
    sade: ['Gözünden ensesine sarı bant', 7, 1.4],
    orta: ['Göğüs çizgisiyle kıyıda', 11, 2.375],
    detayli: ['Akşam denizden dönmüş, harakeke yanında', 26, 4.225],
  }),
  ...bird('huia', 'Huia', '🪶', huia(), {
    sade: ['Uzun kıvrık gaga dişinindir', 9, 1.65],
    orta: ['Turuncu yanak, beyaz kuyruk bandı', 13, 2.65],
    detayli: ['Yemişli dalda', 27, 4.775],
  }),
];
