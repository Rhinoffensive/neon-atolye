import type { NeonTemplate, TemplatePart } from '../../templates';
import { AMBER, GREEN, ICE, RED, YELLOW, ink } from '../kit';
import { around, bird, pens, strokes, type Level } from './levels';

type Drawn = Record<Level, TemplatePart[]>;

/** On a branch, tail hanging, somebody's gold ring in the bill. */
function magpie(): Drawn {
  const back = '40.4 12.3, 38.2 11, 36.4 10.4, 34.8 9.2, 32.4 9, 30.2 10.6, 27.6 13.6, 23.6 15.7, 19.8 18.8, 15.8 23.2';
  const sade = pens(21, 29, 0.8);
  const orta = pens(21, 29, 1);
  const full = pens(21, 29, 1.25);
  return {
    sade: [
      ink('Sırt', ICE, ...sade.z(`${back}, 11.4 29, 7.4 35, 4 41.2, 1 48.4`)),
      ink('Göğüs', ICE, ...sade.z('37.6 13.2, 35.6 14.8, 34.8 18.6, 33.6 22.4, 30.6 26.2, 25.6 29.2')),
      ink('Kanat', GREEN, ...sade.z('31.6 16.6, 30.4 21, 25.8 25, 19.4 28.4, 14.6 33.6, 9.6 40.6, 4.4 47')),
      ink('Altın yüzük', YELLOW, sade.ring(39.8, 15.6, 270)),
      ink('Dal', AMBER, ...sade.z('16.6 34.6, 24 36.6, 32 38.2, 42 36.8')),
    ],
    orta: [
      ink('Sırt', ICE, ...orta.z(`${back}, 12.4 27.4`)),
      ink('Göğüs', ICE, ...orta.z('37.8 13, 36 14, 35.2 16.8, 34.6 20.4, 33 24, 29.6 27.2, 24.6 29.6')),
      ink('Göz', ICE, ...orta.z('32.8 11.6, 35 11.8')),
      ink('Omuz', ICE, ...orta.z('31.2 16.2, 27.8 16, 24.2 17.4, 21.6 20.2')),
      ink('Karın', ICE, ...orta.z('32.4 17.8, 31.4 21.4, 28.2 24.6, 22.8 27.4')),
      ink('Kanat', GREEN, ...orta.z('28.6 20, 25.6 22.4, 21 24.6, 15.4 27.2')),
      ink('Kuyruk', GREEN, ...orta.z('10.8 29.8, 7 35.6, 3.8 41.6, 1 48.4', '14.2 29.8, 10.6 35.6, 7.2 41.2, 4 46.4', '17.8 30, 14.6 35, 11 40, 7.4 44.2')),
      ink('Bacaklar', ICE, ...orta.z('21 31.2, 21.4 34.2', '25.8 31, 26.6 35')),
      ink('Altın yüzük', YELLOW, orta.ring(40.6, 15.2, 270)),
      ink('Dal', AMBER, ...orta.z('17.6 35.4, 24 36.8, 31 38.6, 40.4 37')),
      ink('Yapraklar', GREEN, ...orta.z('34 36.2, 36.6 33.4', '35 40.2, 38.6 41.6')),
    ],
    detayli: [
      ink('Sırt', ICE, ...full.z(`${back}, 12.4 27.4`)),
      ink('Göğüs', ICE, ...full.z('38.2 12.9, 36.2 13.6, 35.3 16.2, 34.7 20.2, 33.4 23.6, 30.4 26.8, 25.2 29.4')),
      ink('Göz', ICE, ...full.z('32.6 11.4, 34.6 11.7')),
      ink('Omuz', ICE, ...full.z('30.8 16, 27.6 15.8, 24.2 17.2, 21.4 19.8', '30.6 18.2, 26.8 20, 21.6 21.4')),
      ink('Karın', ICE, ...full.z('32.9 17.6, 32.2 20.8, 29.8 23.8, 25.4 26.4, 19.6 28.8', '31.6 24, 28.6 26.2')),
      ink('Kanat', GREEN, ...full.z('30.4 20.4, 27.4 22.8, 22.8 25.2, 16 28.2', '26.4 21.9, 22.4 23.6, 15.8 26.4', '18.8 22.6, 16 24.4')),
      ink('Kuyruk', GREEN, ...full.z('10.8 29.6, 7 35.4, 3.8 41.4, 0.8 48.6', '14.4 30, 10.8 35.6, 7 41.2, 3.8 46.2', '18 30.4, 15 34.8, 11.4 39.6, 8 43.2')),
      ink('Kuyruk parıltısı', ICE, ...full.z('12.6 29.8, 8.9 35.5, 5.4 41.3, 2.3 47.4', '16.2 30.2, 12.9 35.2, 9.2 40.4, 5.9 44.7')),
      ink('Bacaklar', ICE, ...full.z('21.4 30.6, 22 34.8', '26.4 30.4, 27.4 36')),
      ink('Altın yüzük', YELLOW, full.ring(40.4, 14.8, 270)),
      ink('Dal', AMBER, ...full.z('18.6 35.6, 24 37, 30 38.8, 36 38.2, 43 39.6', '33.2 37.2, 36 33.6, 37.6 29.4', '29.2 40.2, 31.6 43.4, 35.4 45.4')),
      ink('Yapraklar', GREEN, ...full.z('38.4 28.2, 40.6 25.8', '38.4 31, 41.6 30', '35.2 32.2, 34 29.2', '36.8 46, 40.2 46.6', '33.6 42.8, 36.8 42.4', '31.4 45, 31.6 48.4')),
    ],
  };
}

/** On the nest, in the pose every Anatolian village knows. */
function stork(): Drawn {
  const nape = '15.8 4.6, 17.6 2.4, 20.2 1.7, 22.6 3.2, 23.2 5.8, 22.2 8.6, 19.4 11.6, 17.6 14.4, 17.8 17.6, 20.4 19.6, 25 20.4, 30 22, 34.4 24.6, 38 28, 40.6 32.4';
  const breast = '19.4 7.6, 18.4 9.6, 15.4 12.4, 13.6 15.8, 13.2 20, 14.4 25, 17 29.6, 20.8 33.4, 25 35.8';
  const sade = pens(24, 27, 0.7);
  const orta = pens(24, 27, 0.85);
  const full = pens(24, 27, 1);
  return {
    sade: [
      ink('Sırt', ICE, ...sade.z(`${nape}, 42.6 39`)),
      ink('Göğüs', ICE, ...sade.z(`${breast}, 31 36.8, 37.6 39`)),
      ink('Kanat', ICE, ...sade.z('23 27.4, 28.4 31, 35 33.4')),
      ink('Gaga', RED, ...sade.z('15.6 5.6, 6 12.2')),
      ink('Bacaklar', RED, ...sade.z('24.8 38.6, 25 52', '29.6 39.4, 30.4 52')),
      ink('Yuva', AMBER, ...sade.z('13 54.4, 20 56.6, 28 57, 36 56.4, 42.6 54')),
    ],
    orta: [
      ink('Sırt', ICE, ...orta.z(`${nape}, 42.6 39`)),
      ink('Göğüs', ICE, ...orta.z(`${breast}, 31 36.8, 37.6 39.4`)),
      ink('Göz', ICE, ...orta.z('18.6 4.8, 21 4.6')),
      ink('Kanat', ICE, ...orta.z('22.6 26.6, 27 30, 32.6 32.8, 39 35.6', '28.4 28, 33 30, 38.4 32')),
      ink('Gaga', RED, ...orta.z('15.4 5.2, 6 12.2', '17 7, 10.4 10.8')),
      ink('Bacaklar', RED, ...orta.z('24.8 37.8, 25.4 44, 25 50', '29.2 38.4, 30.4 44, 30.6 50')),
      ink('Yuva', AMBER, ...orta.z('11.6 51.4, 18 53.2, 27 54, 36 53.2, 43.6 51', '14.6 55, 22 56.8, 32 56.8, 40.4 54.8')),
    ],
    detayli: [
      ink('Güneş', YELLOW, ...full.z('26.6 10.4, 31 7, 37 6.4, 42.6 9, 46 14, 46.4 20, 43.8 25.6')),
      ink('Sırt', ICE, ...full.z(nape.replace('15.8 4.6, ', '16.2 3.8, '))),
      ink('Göğüs', ICE, ...full.z(`${breast}, 30 36.6, 35 37.6, 40.6 40.2`)),
      ink('Göz', ICE, ...full.z('18.8 5.4, 20.6 5.2')),
      ink('Göğüs tüyleri', ICE, ...full.z('15.6 17.4, 15.4 20.4, 16.4 24', '18.4 21.6, 18.6 24.6')),
      ink('Kanat', ICE, ...full.z('21.6 23, 26 26.4, 31.4 27.8', '28.6 24, 33.4 25.6, 36.4 28.6', '21 26.6, 25.6 30.4, 32 32.6, 41.6 36.8', '30.4 30, 35 31.6, 41.4 34.2')),
      ink('Gaga', RED, ...full.z('15.4 5.2, 6 12.2', '17 7, 10 10.9')),
      ink('Bacaklar', RED, ...full.z('24.8 37.6, 25.4 42, 25 46.4', '29.2 38.4, 30.2 42.6, 30.4 46.8')),
      ink('Yuva', AMBER, ...full.z('8.4 45.6, 15 48, 24 49.2, 34 48.6, 45 45.4', '11 49.4, 18 51.2, 27 51.6', '29.8 51.4, 36.4 50.2, 42.6 48.2', '15.6 53.6, 24 54.2, 32 53.8, 38.6 52.4', '9 51.8, 13.6 47.6', '44.6 50.8, 39 46.8')),
    ],
  };
}

/** The bald ibis of Birecik on its cliff: red bare face, long red bill, plumes on the nape. */
function ibis(): Drawn {
  const head = '43 10.4, 42 7, 43.4 3.8, 46.4 3.8, 49.4 6.6, 53 9.2, 56 12.2, 58.8 16.4';
  const breast = '44.8 11.6, 45.2 16, 44.6 21, 43 26, 40 30.6, 36 34.4, 33.4 38.4';
  const back = '39.6 14.6, 38.8 17.2, 36.4 18.6, 31.6 18.8, 26.6 20.2, 21.4 23.4, 15.4 28, 9.4 33.8, 2 41.6';
  const sade = pens(29, 28, 0.75);
  const orta = pens(29, 28, 0.9);
  const full = pens(29, 28, 1.02);
  return {
    sade: [
      ink('Baş ve gaga', RED, ...sade.z(head)),
      ink('Sırt', GREEN, ...sade.z(back)),
      ink('Göğüs', GREEN, ...sade.z(breast)),
      ink('Püsküller', ICE, ...sade.z('39.6 7, 34.6 9', '39.8 10.6, 35.4 13.6')),
      ink('Kanat', ICE, ...sade.z('37 24.6, 30 30, 21 34.6, 11 40')),
      ink('Bacaklar', RED, ...sade.z('24 40, 23 51', '31 41, 31.4 51')),
    ],
    orta: [
      ink('Baş ve gaga', RED, ...orta.z(head, '46 9.6, 49.6 9.6, 53 12')),
      ink('Sırt', GREEN, ...orta.z(back)),
      ink('Göğüs', GREEN, ...orta.z(breast)),
      ink('Püsküller', ICE, ...orta.z('40 6, 34.4 7.4', '40 8.6, 34.8 11', '40.6 11.2, 36 14.8')),
      ink('Kanat', ICE, ...orta.z('38 23.6, 31.6 29.6, 22 34.4, 11 40', '33 24.4, 26 29, 16 34')),
      ink('Kuyruk', GREEN, ...orta.z('22 39, 12 44, 3 48.6')),
      ink('Bacaklar', RED, ...orta.z('24 40.6, 22.6 46, 22 51.6', '30.6 41, 31 46.4, 31.6 51.6')),
      ink('Kaya', AMBER, ...orta.z('10 54, 18 53.2, 27 54.4, 36 53.4, 44 55')),
    ],
    detayli: [
      ink('Baş ve gaga', RED, ...full.z(head, '46 9.6, 49.6 9.4, 53 11.8, 55.4 14.8')),
      ink('Göz', YELLOW, ...full.z('44.8 6.4, 46.8 6.8')),
      ink('Sırt', GREEN, ...full.z(back)),
      ink('Göğüs', GREEN, ...full.z(breast)),
      ink('Püsküller', ICE, ...full.z('40 4.6, 36.8 4.4, 33.6 5', '40 6.6, 33.8 8.2', '40 8.6, 34.4 11.4', '40.6 10.6, 35.8 14.4', '41.4 12.6, 41 17')),
      ink('Omuz parıltısı', RED, ...full.z('37 22.4, 33.6 24.6', '33.6 26.6, 30.2 28.4', '30.4 23.6, 27 25.6', '27 27.4, 23.6 29.2')),
      ink('Kanat', ICE, ...full.z('40.2 23.6, 37 28.2, 30.4 32, 21 35.6, 9.6 40', '29.4 30.4, 21 33.6, 12 36.8', '21 31, 14.4 33.6')),
      ink('Kuyruk', GREEN, ...full.z('31.6 36, 22 39.4, 12 43.6, 2 48.8', '19 38, 5.4 43.4')),
      ink('Bacaklar', RED, ...full.z('24 40.6, 22.6 45.6, 22 50.4', '30.6 38.6, 31 45, 31.6 50.4')),
      ink('Kaya', AMBER, ...full.z('6 53.4, 14 51.8, 24 52.6, 35 52, 46 53.2, 54 51.4', '44 48.6, 49 47, 55 48')),
    ],
  };
}

/** Crest up, zebra wings, on a stump. */
function hoopoe(): Drawn {
  const breast = '44.8 17.4, 44.2 21, 44.2 26, 43 31, 40 36, 35.4 40.6, 30.8 44';
  const back = '31.6 15.6, 33.8 18, 35 20.6, 33 23.2, 28.4 25.6, 23.4 28.8, 18 33.6, 12.6 39.2, 7.4 45.6';
  const at = around(38.8, 15.4);
  const ray = (a: number, r0: number, r1: number) => `${at(a, r0)}, ${at(a, r1)}`;
  /** top of the head, from the nape to the bill */
  const crown = (r: number, end = 354) => [192, 215, 245, 275, 305, 330, end].map((a) => at(a, r)).join(',');
  const sade = pens(29, 30, 0.7);
  const orta = pens(29, 30, 0.84);
  const full = pens(29, 30, 0.88);
  const seven = [200, 219, 238, 257, 276, 295, 314];
  const nine = [196, 211.5, 227, 242.5, 258, 273.5, 289, 304.5, 320];
  return {
    sade: [
      ink('Tepelik', AMBER, ...sade.z(...[200, 226, 252, 278, 304].map((a) => ray(a, 7, 14)))),
      ink('Baş', AMBER, ...sade.z(crown(5.2, 340))),
      ink('Göğüs', AMBER, ...sade.z(`${breast}, 26.6 47.6`)),
      ink('Sırt', AMBER, ...sade.z(`${back}, 1.4 56`)),
      ink('Gaga', ICE, ...sade.z('46.2 15, 51 14.8, 57.6 16.6')),
      ink('Kanat bantları', ICE, ...sade.z('31 29.6, 33 34.4, 32.4 39', '24.4 32.6, 27 37.6, 26 42.4', '18 37.6, 20.6 41.6, 19.6 46')),
    ],
    orta: [
      ink('Tepelik', AMBER, ...orta.z(...seven.map((a) => ray(a, 7, 12.2)))),
      ink('Tepelik uçları', ICE, ...orta.z(...seven.map((a) => ray(a, 14.4, 16.4)))),
      ink('Baş', AMBER, ...orta.z(crown(5, 345))),
      ink('Göğüs', AMBER, ...orta.z(breast)),
      ink('Sırt', AMBER, ...orta.z(back)),
      ink('Göz', ICE, ...orta.z('40 15.6, 42.2 15.6')),
      ink('Gaga', ICE, ...orta.z('46.4 15, 51 14.8, 57.6 16.6')),
      ink('Kanat bantları', ICE, ...orta.z('34 27.6, 36.4 32, 36 36.6', '28.4 30.4, 31 35, 30.4 39.6', '22.6 33.8, 25.4 38, 24.8 42.4', '17 38.2, 19.6 41.6, 19 45.4')),
      ink('Kuyruk', AMBER, ...orta.z('6.4 47.6, 1 56.4', '15 47.6, 9.2 57')),
      ink('Kuyruk bandı', ICE, ...orta.z('6.4 52.3, 8.3 53.1')),
      ink('Bacaklar', AMBER, ...orta.z('28.4 46.6, 28.6 50.4')),
      ink('Kütük', GREEN, ...orta.z('18 53.8, 26 52.8, 36 53, 46 54.6')),
    ],
    detayli: [
      ink('Tepelik', AMBER, ...full.z(...nine.map((a) => ray(a, 7, 11.8)))),
      ink('Tepelik uçları', ICE, ...full.z(...nine.map((a) => ray(a, 14.6, 16.4)))),
      ink('Baş', AMBER, ...full.z(crown(4.9))),
      ink('Göz', RED, ...full.z('39.8 15.4, 41.8 15.4')),
      ink('Gaga', ICE, ...full.z('46.4 15, 51 14.8, 57.6 16.6')),
      ink('Göğüs', AMBER, ...full.z(breast, '41.4 21, 41.6 25.4')),
      ink('Sırt', AMBER, ...full.z(back)),
      ink('Kanat bantları', ICE, ...full.z('36 25.2, 39 29.4, 39.2 34.4', '30.8 27.8, 34 32.6, 33.8 38', '25.8 30.6, 29 35.4, 28.6 40.8', '20.8 34.2, 24 38.6, 23.4 43.4', '15.8 38.8, 18.8 42.4, 18 46.4')),
      ink('Kanat', YELLOW, ...full.z('33.6 27, 36.6 31.4, 36.6 36', '28.4 29.6, 31.6 34.4, 31.2 39.2', '23.4 32.6, 26.6 37.2, 26 42', '18.4 36.8, 21.4 40.8, 20.8 44.8')),
      ink('Kuyruk', AMBER, ...full.z('6.2 47.6, 0.8 56.6', '14.6 48.2, 9 57')),
      ink('Kuyruk bandı', ICE, ...full.z('6.4 52, 8.4 52.8')),
      ink('Bacaklar', AMBER, ...full.z('27.6 47.4, 27.8 50', '33 46.4, 33.6 50.2')),
      ink('Kütük', GREEN, ...full.z('17 53.6, 26 52.6, 37 52.8, 49 54.6', '47 51.4, 50 47.6, 50.4 43', '44.4 51, 44 46.4')),
    ],
  };
}

/** Eyes on the water, ready to drop. */
function kingfisher(): Drawn {
  const back = '23.2 13.6, 23.2 10.2, 25.2 7, 28.6 5.4, 32.4 6, 35.8 8.4, 39 11.4, 44 13.4, 50 17, 55.4 22, 60 27, 65 32.6';
  const breast = '31.2 19, 32.8 22.8, 36.2 26.8, 40.8 29.8, 46 31.2, 52 31.2, 57.4 31';
  const sade = pens(41, 24, 0.75);
  const orta = pens(41, 24, 1);
  const full = pens(41, 24, 1.2);
  return {
    sade: [
      ink('Sırt', ICE, ...sade.z(back)),
      ink('Gaga', ICE, ...sade.z('22.6 15.4, 17.4 24.8')),
      ink('Göğüs', AMBER, ...sade.z(`25.4 15.4, 28.8 16, ${breast}`)),
      ink('Kanat', ICE, ...sade.z('36 16.6, 40 20.6, 46.6 23.8, 53.6 26.4')),
      ink('Dal', GREEN, ...sade.z('62 37.8, 52 36, 42 35.4, 32 37')),
    ],
    orta: [
      ink('Sırt', ICE, ...orta.z(back)),
      ink('Gaga', ICE, ...orta.z('22.8 15, 17.4 24.8')),
      ink('Alt gaga', RED, ...orta.z('25.4 16.8, 20.6 22.8')),
      ink('Göz', ICE, orta.ring(28, 11.4)),
      ink('Yanak', AMBER, ...orta.z('31.8 12.4, 35.4 12.6')),
      ink('Göğüs', AMBER, ...orta.z(`29 16.8, ${breast}`)),
      ink('Kanat', ICE, ...orta.z('35.4 16, 39.4 20.2, 46 23.6, 52.6 25.8, 58.6 30', '42 17, 48.4 20.4, 54.4 24.4')),
      ink('Ayaklar', RED, ...orta.z('42.6 32.4, 42.8 35', '47.6 33, 48.2 35.4')),
      ink('Dal', GREEN, ...orta.z('66 38.8, 56 37.4, 46 37, 36 38, 28 41.4')),
    ],
    detayli: [
      ink('Sırt', ICE, ...full.z(back)),
      ink('Gaga', ICE, ...full.z('22.8 15, 17.4 24.8')),
      ink('Alt gaga', RED, ...full.z('25.2 16.4, 20 23')),
      ink('Göz', ICE, full.ring(28, 11.4)),
      ink('Tepe benekleri', ICE, ...full.z('25.6 9.4, 27.4 8', '30 7.8, 32.2 8.6')),
      ink('Yanak', AMBER, ...full.z('31 11.8, 33.8 11.6')),
      ink('Boyun', ICE, ...full.z('30 14.4, 34 14.8, 37.4 13.4')),
      ink('Göğüs', AMBER, ...full.z(`27 16.2, 29.4 16.6, ${breast}`, '34.6 18.4, 36.8 22.4, 40.6 25.6, 45 27.8', '38 20.8, 41 23.6, 45.6 25.6')),
      ink('Kanat', ICE, ...full.z('37.8 16.4, 42.4 21, 49 23.8, 56 26.8, 61.4 32', '42 15.8, 46.4 18.8, 52 21.2', '48 18, 53 21.4, 57.6 25.8')),
      ink('Kuyruk altı', AMBER, ...full.z('50 28.6, 55 29.2')),
      ink('Ayaklar', RED, ...full.z('42.6 33, 42.8 34.4', '47.8 33.2, 48 34.6')),
      ink('Dal', GREEN, ...full.z('64 38, 57 36.8, 48 36.6, 38 37.2, 32 39.4')),
      ink('Sazlar', GREEN, ...full.z('69.4 47, 68.4 34, 69.6 21', '73.8 47, 74 32, 73 15', '64.6 47, 65.2 41.8')),
      ink('Saz başları', AMBER, ...full.z('69.9 18, 70.5 11.6', '72.7 12, 72.1 5.6')),
      ink('Balık', YELLOW, ...full.z('24.8 36.6, 21.4 34.4, 17.4 34, 13 36.6, 17.2 39.4, 21.2 39.2, 24.8 37.8', '28.8 34, 26.6 37.2*, 29 40.6')),
      ink('Su', ICE, ...full.z('10 44.6, 16 43.8, 22 44.6, 28 43.8, 34 44.6', '40 45.4, 46 44.6, 52 45.4, 58 44.6')),
    ],
  };
}

/** Red bill, a black collar through the eye, striped flanks. */
function chukar(): Drawn {
  const back = '8.6 3, 10.8 1.6, 13.8 2, 16.2 4.2, 17.2 7.4, 18 10.6, 20.4 13, 25 15, 30 18, 34.6 22.6, 38.4 27.4, 42 33, 46.4 39, 51 45.4';
  const breast = '10.4 14, 9.4 17.4, 9.6 21.4, 11.2 25.6, 14.6 30.8, 18.6 35.2, 23.2 38.6, 28 39.8, 33.6 38.8, 39 41.8, 44.4 45.8, 49.4 47.4';
  const bill = '7.8 4.2, 5.6 4.4, 4 6';
  const sade = pens(28, 26, 0.76);
  const orta = pens(28, 26, 0.94);
  const full = pens(28, 26, 1.06);
  return {
    sade: [
      ink('Sırt', AMBER, ...sade.z(back)),
      ink('Göğüs', AMBER, ...sade.z(breast)),
      ink('Gaga', RED, ...sade.z('7.8 4.4, 4.2 5.8')),
      ink('Gerdanlık', ICE, ...sade.z('11 5.2, 13.6 6, 14.4 8.6, 13 11.6, 10.4 12.4')),
      ink('Böğür çizgileri', ICE, ...sade.z('19.4 25.4, 18.4 31', '24.4 28.4, 23.6 35', '29.6 31, 29 36.4')),
      ink('Bacaklar', RED, ...sade.z('23.4 41, 22.6 46', '28.4 42, 27.6 47')),
    ],
    orta: [
      ink('Sırt', AMBER, ...orta.z(back)),
      ink('Göğüs', AMBER, ...orta.z(breast)),
      ink('Gaga', RED, ...orta.z(bill)),
      ink('Gerdanlık', ICE, ...orta.z('10.6 5, 13.4 5.8, 14.6 8.4, 13.4 11.4, 10.6 12.6')),
      ink('Kanat', AMBER, ...orta.z('14.4 17, 15 21, 18.6 24, 24.6 27.2, 32 30.4, 40.6 33.6')),
      ink('Böğür çizgileri', ICE, ...orta.z('16.4 25.6, 15.4 29.6', '19.8 27.4, 18.8 32.4', '23.2 29.2, 22.4 35', '26.6 30.8, 26 36.8', '30 32.2, 29.6 36.8')),
      ink('Bacaklar', RED, ...orta.z('23.4 41, 22.8 46.6', '28.4 41.8, 27.8 47.4')),
      ink('Ayaklar', RED, ...orta.z('24.6 48.4, 17.6 48.4', '30.6 49.4, 27 49.4')),
    ],
    detayli: [
      ink('Sırt', AMBER, ...full.z(back)),
      ink('Göğüs', AMBER, ...full.z(breast)),
      ink('Gaga', RED, ...full.z(bill)),
      ink('Göz halkası', RED, full.ring(10.8, 5, 150)),
      ink('Gerdanlık', ICE, ...full.z('13.6 5.4, 15 8.2, 13.8 11.6, 10.6 12.8')),
      ink('Kanat', AMBER, ...full.z('14.4 16.6, 14.8 20.8, 18.6 24, 24.6 27.2, 32 30.4, 41 33.8')),
      ink('Kanat tüyleri', YELLOW, ...full.z('18.4 16, 18.4 19.4, 21 21.6', '23 17.4, 23.2 20.6, 26 22.8', '28 20.6, 28.4 23.6, 31.2 25.6', '32.6 24.2, 33.4 27, 37 29.4')),
      ink('Böğür çizgileri', ICE, ...full.z('16 24.8, 14.8 28.4', '19 26.6, 17.8 31.8', '22 28.2, 21 34.6', '25 29.6, 24.2 36.4', '28 31, 27.4 37.4', '31 32.2, 30.6 37')),
      ink('Böğür kızılı', RED, ...full.z('17.5 25.8, 16.4 30', '20.5 27.4, 19.4 33.2', '23.5 29, 22.6 35.6', '26.5 30.4, 25.8 36.8', '29.5 31.8, 29 37.2')),
      ink('Kuyruk', AMBER, ...full.z('36 36.2, 42 40.4, 47.4 44.6')),
      ink('Bacaklar', RED, ...full.z('23.4 41, 22.8 46.4', '28.4 41.8, 27.8 47')),
      ink('Ayaklar', RED, ...full.z('24.6 48.2, 17.4 48.2', '31.4 48.9, 27.2 48.9')),
      ink('Kekik', GREEN, ...full.z('6 50.2, 14 50, 22 50.4', '9.6 48, 8.4 44', '12 47.6, 13.6 43.8', '33.6 50.6, 41 50.4, 48.4 50.8', '38 48.4, 37.6 44.6')),
    ],
  };
}

/** Knee-deep in the salt lake under Mount Hasan, one leg tucked up. */
function flamingo(): Drawn {
  const outer = '33.6 4.8, 31 3.8, 28.4 4.8, 26.6 7.6, 26.4 11.4, 28.2 15.4, 30.4 19.4, 30.8 23.2, 28.8 26, 25 27.2, 18 27.4, 12 29.6, 7.4 33.2, 4.2 38, 2.4 45';
  const inner = '32.6 7.6, 30.4 8.8, 29.8 11.4, 31.2 14.8, 33.4 19, 34.2 23.6, 32.2 28.4, 27.6 32.8, 22 36.6, 16 39.8, 9.4 43.4';
  const sade = pens(20, 35, 0.6);
  const orta = pens(20, 35, 0.72);
  const full = pens(20, 35, 0.82);
  return {
    sade: [
      ink('Boyun ve sırt', RED, ...sade.z(outer)),
      ink('Göğüs', RED, ...sade.z(inner)),
      ink('Gaga', YELLOW, ...sade.z('34.6 5.6, 37.4 7.4, 37.8 11.6')),
      ink('Bacak', RED, ...sade.z('13.4 43.4, 13.6 55, 14 65')),
      ink('Su', ICE, ...sade.z('3 68, 9 66.8, 15 68, 21 66.8, 27 68')),
    ],
    orta: [
      ink('Boyun ve sırt', RED, ...orta.z(outer)),
      ink('Göğüs', RED, ...orta.z(inner)),
      ink('Göz', YELLOW, ...orta.z('30.4 6.4, 32.4 6')),
      ink('Gaga', YELLOW, ...orta.z('35 5.6, 37.4 7.4, 37.8 11.4')),
      ink('Kanat', RED, ...orta.z('24.6 31, 17 33, 10.6 37', '20 35.2, 13.6 38, 7.6 42')),
      ink('Bacaklar', RED, ...orta.z('17.6 43.6, 17.4 54, 17.6 64.6', '12.2 45.6, 7.4 53.4*, 14 55.4')),
      ink('Su', ICE, ...orta.z('4 67, 10 66, 16 67, 22 66, 28 67', '14 70.6, 20 69.6, 26 70.6, 32 69.6')),
    ],
    detayli: [
      ink('Boyun ve sırt', RED, ...full.z(outer)),
      ink('Göğüs', RED, ...full.z(inner)),
      ink('Göz', YELLOW, ...full.z('30.2 6.2, 32.2 6')),
      ink('Gaga', YELLOW, ...full.z('35 5.6, 37.4 7.4, 37.8 11.4')),
      ink('Kanat', RED, ...full.z('26 29.8, 18.4 31.2, 11.6 35', '22.6 33, 15.6 35.2, 9 39.4', '19.4 36.4, 13 39, 6.4 43')),
      ink('Bacaklar', RED, ...full.z('17 41.4, 17.2 54, 17.6 63', '12.6 44, 7.4 52.6*, 14.6 54.6')),
      ink('Hasan Dağı', AMBER, ...full.z('-22 58.6, -14 56.6, -7 51.6, -2.6 47.6*, 2 51', '22.4 57.6, 29 54, 35 46.8*, 38.6 49.6*, 43.8 42.8*, 50 50.6, 56 55.4, 62 58')),
      ink('Su', ICE, ...full.z('-18 64, -11 63, -4 64, 3 63, 10 64', '6 68, 13 67, 20 68, 27 67, 34 68', '30 63.6, 37 62.6, 44 63.6, 51 62.6, 58 63.6')),
    ],
  };
}

/** Neck and legs stretched, wings up, on the way back in spring. */
function crane(): Drawn {
  const neck = '62.4 20.4, 58 21.4, 52.6 22.6, 47.6 23';
  const belly = '66.4 23, 62.6 23.8, 57 25.4, 52 27.8, 47 30.6, 41 32.8, 34.4 33.6, 27.4 33, 20.6 31.4';
  const edge = '46.6 22.4, 44 15.6, 39.4 9.2, 33 4.2';
  const trail = '30.6 27.6, 27.2 23.4, 25.4 18.6, 25 14.4';
  const fingers = ['31.4 2.8, 25 -3', '28.8 4.8, 21.4 0.4', '27 7.2, 19 4.2', '26 9.8, 18 8', '25.2 12.4, 17.6 11.8'];
  const sade = pens(41, 20, 0.62);
  const orta = pens(41, 20, 0.85);
  const full = pens(41, 20, 1);
  return {
    sade: [
      ink('Boyun ve kanat', ICE, ...sade.z(`66.8 20.4, 64.4 19.6, ${neck}, 45.4 19!, 42.6 13, 37 6.6, 29 1.2, 22 -1.4`)),
      ink('Gövde', ICE, ...sade.z(belly)),
      ink('Kanat', ICE, ...sade.z('30.6 27, 27.6 21, 22.6 15, 17 11')),
      ink('Uzak kanat', ICE, ...sade.z('52.6 19.6, 55 13, 59.4 6.6, 65.6 1.6')),
      ink('Gaga', AMBER, ...sade.z('69 21.4, 75 23')),
      ink('Bacaklar', AMBER, ...sade.z('26 36, 16 38, 5 40.6')),
    ],
    orta: [
      ink('Tepe', RED, ...orta.z('67 20.4, 65 19.4, 62.4 20')),
      ink('Boyun', ICE, ...orta.z('60 21, 55 22.2, 49.6 23')),
      ink('Gaga', AMBER, ...orta.z('69.2 21.6, 75 23.2')),
      ink('Gövde', ICE, ...orta.z(belly)),
      ink('Kanat', ICE, ...orta.z(edge, trail, ...fingers)),
      ink('Uzak kanat', ICE, ...orta.z('52.6 19.6, 55 13, 59.4 6.6, 65.6 1.6', '58 18, 60.6 13.4, 65.4 8.6')),
      ink('Bacaklar', AMBER, ...orta.z('27.6 36, 17 38, 5.4 40.4', '31 37.6, 20 40.4, 9.4 43')),
    ],
    detayli: [
      ink('Tepe', RED, ...full.z('66 19.9, 64.8 19.5, 63.6 19.7')),
      ink('Boyun', ICE, ...full.z('60 21, 55 22.2, 49.6 23')),
      ink('Gaga', AMBER, ...full.z('69.2 21.6, 75 23.2')),
      ink('Gövde', ICE, ...full.z(belly)),
      ink('Kanat', ICE, ...full.z(edge, trail, ...fingers)),
      ink('Kanat tüyleri', ICE, ...full.z('36.4 10.4, 32 10.8, 28 12.8', '39.8 14.4, 34.4 14.8, 28.2 17', '42.2 18.6, 36.4 19, 30 21.6', '43.4 23, 38.4 23.4, 33.2 25.6')),
      ink('Uzak kanat', ICE, ...full.z('52.6 19.6, 55 13, 59.4 6.6, 65.6 1.6', '56 19.4, 58.6 13.6, 63 8.8', '60.4 17.4, 62.4 13.8, 66 10.8')),
      ink('Bacaklar', AMBER, ...full.z('27.6 36, 17 38, 5.4 40.4', '31 37.6, 20 40.4, 9.4 43')),
      ink('Güneş', YELLOW, ...full.z('50.4 44, 51.6 38.6, 56.4 34.8, 62 35.6, 65.8 39.8, 66.4 44')),
      ink('Bulut', RED, ...full.z('38 44.6, 46.6 44.6', '70.4 44.6, 77 44.6', '56 40.6, 62 40.6')),
      ink('Uzaktaki turnalar', AMBER, ...full.z(...strokes(3, -0.6, '2 22', '5.6 18.4', '9.2 14.8', '6.4 25.4', '10.8 28.8'))),
    ],
  };
}

export const ANATOLIAN_BIRDS: NeonTemplate[] = [
  ...bird('saksagan', 'Saksağan', '🐦', magpie(), {
    sade: ['Gagasında altın yüzük', 5, 1.55],
    orta: ['Kanadı, bacakları ve üç tüylü kuyruğuyla', 15, 2.725],
    detayli: ['Yeşil mavi parlayan kuyruk, yapraklı dal', 27, 5.075],
  }),
  ...bird('leylek', 'Leylek', '🐦', stork(), {
    sade: ['Yuvasında ayakta', 7, 1.65],
    orta: ['Göz, kanat tüyleri, iki sıra dal', 11, 2.6],
    detayli: ['Çalı çırpı yuvasında, arkasında güneş', 20, 4.35],
  }),
  ...bird('kelaynak', 'Kelaynak', '🐦', ibis(), {
    sade: ['Çıplak kızıl baş, ensede püsküller', 8, 1.65],
    orta: ['Kanadı ve kuyruğuyla kayada', 13, 3],
    detayli: ['Birecik kayalığında, omzunda bakır parıltı', 23, 4.725],
  }),
  ...bird('ibibik', 'İbibik', '🐦', hoopoe(), {
    sade: ['Açık tepelik, zebra kanat', 12, 1.75],
    orta: ['Beyaz uçlu tepelik, bantlı kuyruk', 28, 3.125],
    detayli: ['Dokuz tüylü tepelik, iki renk kanat bantları', 41, 4.525],
  }),
  ...bird('yalicapkini', 'Yalıçapkını', '🐦', kingfisher(), {
    sade: ['Dalda, gagası suya dönük', 5, 1.425],
    orta: ['Göz, kızıl yanak, kırmızı alt gaga', 11, 2.575],
    detayli: ['Sazlıkta, gözü balıkta', 27, 6.225],
  }),
  ...bird('turna', 'Turna', '🐦', crane(), {
    sade: ['Boynu uzanmış, kanatları yukarıda', 6, 1.35],
    orta: ['Kızıl tepe, parmak parmak telekler', 15, 2.625],
    detayli: ['Batan güneşin üstünde, arkasında sürüsü', 29, 4.75],
  }),
  ...bird('keklik', 'Kınalı keklik', '🐦', chukar(), {
    sade: ['Kırmızı gaga, gerdanlık, çizgili böğür', 9, 1.675],
    orta: ['Kanadı ve beş böğür çizgisiyle', 14, 2.65],
    detayli: ['Kekiklerin arasında, böğrü iki renk çizgili', 31, 5.025],
  }),
  ...bird('flamingo', 'Flamingo', '🦩', flamingo(), {
    sade: ['Boyunla sırt tek çizgi', 5, 1.25],
    orta: ['Tek ayak üstünde, kanat tüyleriyle', 10, 2.15],
    detayli: ["Tuz Gölü'nde, arkasında Hasan Dağı", 14, 3.85],
  }),
];
