/**
 * Champions of a fantasy arena. Names, figures and colours are all made up for this app. ICE stands for
 * stone, steel, bone and moonlit fur, AMBER for wood, skin and warm fur, RED for embers, coral and cloth,
 * YELLOW for eyes, gold and lightning, GREEN for leaves, moss and things from the swamp.
 */
import type { NeonTemplate, TemplatePart } from '../../templates';
import { AMBER, GREEN, ICE, RED, YELLOW, both, circ, dot, ink, maker, shift } from '../kit';

/** A golem of boulders with a furnace burning in its chest. */
const golem = (): TemplatePart[] => [
  ink('Kafa', ICE, '26.6 11.4*, 17.4 11.4*, 17.4 3.6*, 26.6 3.6*z'),
  ink('Bakış', YELLOW, '19.6 7.5, 24.4 7.5'),
  ink('Omuz kayaları', ICE, ...both('14.4 12.4, 8.4 9.8, 2.6 12.8, 1.2 19.2, 5.4 23.4, 11.8 22, 15 17.6z')),
  ink('Kor çatlaklar', RED, ...both('4.8 14.6, 9 16.4*, 6.4 20.4')),
  ink('Gövde', ICE, '15 23.8, 17 33.6*, 27 33.6*, 29 23.8'),
  ink('Ocak', RED, circ(22, 21.8, 5.2)),
  ink('Alev', YELLOW, '22 18.2!, 24.4 21.8, 23.6 24.4, 22 25, 20.4 24.4, 19.6 21.8z'),
  ink('Kollar', ICE, ...both('5 25.8, 4.4 30.8')),
  ink('Yumruklar', AMBER, ...both('12 32.4*, 1.8 32.4*, 1.8 40.4*, 12 40.4*z', '6.9 34.6, 6.9 38.2')),
  ink('Bacaklar', ICE, ...both('16.4 35.8, 15.2 43*, 20.4 43*, 20.4 35.8')),
  ink('Kıvılcımlar', YELLOW, ...both('9.6 7.4, 11.6 3.4')),
];

/** An ancient tree that woke up: two branches for a crown, moss for a beard. */
function treeElder(): TemplatePart[] {
  const leaf = (x: number, y: number, deg: number) => shift('0 0!, 2.8 -2, 6.4 0!, 2.8 2z', x, y, 1, deg);
  return [
    ink('Gövde', AMBER, ...both('8.6 43.4, 12.8 37, 12 29, 12.8 21.6, 8.8 15.4, 2.4 13.4')),
    ink('Dallar', AMBER, ...both('15.2 18.4, 14 11.4, 8.6 6.4', '18.8 16.6, 18.6 10, 16.4 4.6')),
    ink('Yapraklar', GREEN, ...both(leaf(1, 12, -140), leaf(7, 5, -140), leaf(15.8, 3, -110)), leaf(22, 10.6, -90)),
    ink('Kaşlar', AMBER, ...both('14.8 23, 17.8 20.8, 20.6 22.8')),
    ink('Gözler', YELLOW, ...both(circ(17.6, 25.4, 1.7))),
    ink('Burun', AMBER, '21 24.4, 20 29, 22 30.8, 24 29, 23 24.4'),
    ink('Yosun sakal', GREEN, ...both('20.6 32.6, 17.6 31.2, 14.8 33.4', '17.6 35, 16.4 42.4'), '22 34, 22 43.4'),
  ];
}

/** An owl that carries the storm on its chest. */
const stormOwl = (): TemplatePart[] => [
  ink('Gövde', ICE, '22 9.8, 15.4 8.4, 8.4 2!, 10.4 13, 8.2 22, 10.2 32, 16 38.2, 22 40, 28 38.2, 33.8 32, 35.8 22, 33.6 13, 35.6 2!, 28.6 8.4z'),
  ink('Gözler', YELLOW, ...both(circ(16.3, 16.4, 3.9))),
  ink('Göz bebekleri', AMBER, ...both(dot(16.3, 16.4))),
  ink('Gaga', AMBER, '20 20.6, 22 25.2!, 24 20.6'),
  ink('Kanatlar', ICE, ...both('12 23.4, 13.2 30, 17 35')),
  ink('Göğsündeki şimşek', YELLOW, '24.6 26.6, 19.2 32*, 25 32*, 20.6 37.2'),
  ink('Pençeler', AMBER, ...both('16.6 40.6, 16.6 44.4')),
  ink('Dal', AMBER, '3 46.4, 14 45.8, 30 46.6, 41 45.4'),
  ink('Fırtına', ICE, ...both('4.4 21, 1 25.2*, 5 27*, 1.6 31.6')),
  ink('Yıldırımlar', RED, ...both('3.6 6, 0.4 10.4*, 4.4 11.8*, 1.6 16')),
];

/** A desert seer: a veil over the mouth, a third eye on the turban, the sun behind. */
function seer(): TemplatePart[] {
  const ray = (deg: number) => shift('16.6 0, 21 0', 22, 14, 1, deg);
  return [
    ink('Güneş ışınları', AMBER, ...[-170, -148, -126, -106, -74, -54, -32, -10].map(ray)),
    ink('Sarık', YELLOW, '10.8 20.4, 8.8 13.2, 12.4 6.4, 18 3, 26 3, 31.6 6.4, 35.2 13.2, 33.2 20.4', ...both('11.8 15.4, 13.6 10.4, 18.2 6.6')),
    ink('Üçüncü göz', ICE, '15.6 13!, 22 9.2, 28.4 13!, 22 16.8z'),
    ink('İris', RED, dot(22, 13)),
    ink('Sarığın ucu', YELLOW, '12.4 21.6, 22 19.4, 31.6 21.6'),
    ink('Gözler', AMBER, ...both('14 24.6, 17 26, 20 24.8')),
    ink('Peçe', RED, '11.4 28.2, 22 30.2, 32.6 28.2', '11.8 30.6, 14.4 37, 22 42.4!, 29.6 37, 32.2 30.6', ...both('17 32.6, 19.4 37.6')),
  ];
}

/** A frog shaman wearing a water lily, staff in hand. */
const frogShaman = (): TemplatePart[] => [
  ink(
    'Kafa',
    GREEN,
    '22 13, 17.2 12, 14.8 7.6, 9.6 6.4, 5.8 10.2, 6.2 15, 4 19.6, 9.6 25.6, 22 28.2, 34.4 25.6, 40 19.6, 37.8 15, 38.2 10.2, 34.4 6.4, 29.2 7.6, 26.8 12z',
  ),
  ink('Gözler', YELLOW, ...both(circ(10.6, 11.4, 1.9))),
  ink('Ağız', RED, '8.6 19.6, 14 22.6, 22 23.6, 30 22.6, 35.4 19.6'),
  ink('Nilüfer', RED, '22 11!, 19.6 6.4, 22 1!, 24.4 6.4z', ...both('19 9.4, 16.8 4.6, 17.8 0.4')),
  ink('Bacaklar', GREEN, ...both('12 30, 8.6 34.8, 9 40.6, 14 43.2, 19 42.6')),
  ink('Diş kolye', ICE, '14.8 30.4, 22 33.6, 29.2 30.4'),
  ink('Taş', RED, dot(22, 36.8)),
  ink('Kol', GREEN, '36.6 32, 39.4 33, 42.4 30.6'),
  ink('Asa', AMBER, '44.4 43.4, 44.4 13, 42.2 7.4, 45.2 3, 49.6 4.6, 49.2 9, 46.2 9.4'),
];

/** An armoured rhinoceros, head on. */
const rhino = (): TemplatePart[] => [
  ink('Boynuz', AMBER, '22 9.4!, 24.8 20.4, 27.2 31, 22 33.6, 16.8 31, 19.2 20.4z'),
  ink('Kafa', ICE, ...both('10.4 14, 9.4 21.4, 12 29.4, 10.4 35.8, 14.6 41.6, 21 43.2')),
  ink('Kulaklar', ICE, ...both('10.4 11.6, 4.8 7.8, 4 0.6!, 11 4, 14 9')),
  ink('Alın zırhı', RED, '14.8 15.4, 16.6 7, 22 3.4, 27.4 7, 29.2 15.4'),
  ink('Perçin', YELLOW, dot(22, 6.4)),
  ink('Gözler', YELLOW, ...both(dot(13.6, 21.4))),
  ink('Kaşlar', ICE, ...both('12 17.2, 16.2 19')),
  ink('Burun delikleri', RED, ...both(dot(15.6, 37))),
  ink('Ağız', ICE, '18.8 38.6, 22 40, 25.2 38.6'),
  ink('Omuz zırhı', AMBER, ...both('6.4 25.4, 1.8 32, 1.6 42.6', '7.6 33, 6.6 42.6')),
];

/** A fox who works at night: mask on, scarf loose. */
const nightFox = (): TemplatePart[] => [
  ink('Kafa', AMBER, '22 37!, 13 28.8, 6.4 18.6, 6.8 2.6!, 15.6 10, 22 11.4, 28.4 10, 37.2 2.6!, 37.6 18.6, 31 28.8z'),
  ink('Kulak içleri', RED, ...both('9.8 14, 9.8 8.4*, 13.8 12')),
  ink('Maske', ICE, '22 19.2, 16 16.4, 9.8 17.2, 11.4 23.2, 16.6 25.6, 22 23.4, 27.4 25.6, 32.6 23.2, 34.2 17.2, 28 16.4z'),
  ink('Gözler', YELLOW, ...both('13 19.8, 17.8 21.8')),
  ink('Burun', RED, circ(22, 32, 1.4)),
  ink('Bıyıklar', ICE, ...both('15 27.8, 10 29.4')),
  ink('Hilal', YELLOW, '25.4 -2.4!, 20.4 -1.4, 17.8 2.6, 20 6.8, 25 7.6!, 22.4 5, 22.4 0.4z'),
  ink('Atkı', RED, '11 35, 16 39.4, 22 40.8, 28 39.4, 33 35', '32.6 38.6, 37.6 41, 43 38.4', '30.6 41, 34.6 44.2, 39.6 43.8'),
];

/** The queen of the reef: a crown of living coral, hair that swims. */
const reefQueen = (): TemplatePart[] => [
  ink('Mercan taç', RED, '22 10.6, 22 0', ...both('20.2 8, 17.8 2.8', '16.2 11.8, 13.6 6.6, 9 3.4', '12 9.8, 7.2 9.4')),
  ink('Taç çemberi', YELLOW, '13 15.4, 22 13.2, 31 15.4'),
  ink('Yüz', AMBER, '14.4 18.4, 14.8 25, 18 30.4, 22 32.2, 26 30.4, 29.2 25, 29.6 18.4'),
  ink('Gözler', ICE, ...both('16.6 21.6, 18.6 23, 20.6 21.6')),
  ink('Dudaklar', RED, '19.6 27.2, 22 28.4, 24.4 27.2'),
  ink('Saçlar', GREEN, ...both('12.2 18.4, 8.4 23.2, 10.4 29.2, 6.4 34.4, 2 32, 3.4 28', '12.8 30.4, 14.4 35.6, 10.8 40.6, 5.8 39.8')),
  ink('Kolye', YELLOW, '17 35.4, 22 37.8, 27 35.4'),
  ink('İnci', ICE, dot(22, 41)),
];

/** The captain of a ship nobody has seen since. */
const boneCaptain = (): TemplatePart[] => [
  ink('Şapka', RED, '4.8 14.8, 9.4 6.6, 16 5, 22 1.4, 28 5, 34.6 6.6, 39.2 14.8, 30.8 11.8, 22 11, 13.2 11.8z'),
  ink('Şapka taşı', YELLOW, circ(22, 6.4, 1.6)),
  ink('Kafatası', ICE, '12.6 15.6, 11.4 21.6, 14.2 27.2, 15.6 32*, 28.4 32*, 29.8 27.2, 32.6 21.6, 31.4 15.6'),
  ink('Göz', RED, circ(17.4, 20.8, 2.6)),
  ink('Göz bandı', AMBER, '23.6 18.6*, 30 18.6*, 29 23, 26.8 24.6, 24.4 23z', '12.8 13.4!, 22.4 16.4'),
  ink('Burun', ICE, '20.4 28, 22 24.8*, 23.6 28'),
  ink('Çene', ICE, '16.4 34.4, 17.6 38.8, 22 40.6, 26.4 38.8, 27.6 34.4'),
  ink('Dişler', ICE, '20.6 34.2, 20.6 37.8'),
  ink('Altın diş', YELLOW, '23.4 34.2, 23.4 37.8'),
  ink('Palalar', ICE, ...both('3.6 19, 2.2 27.4, 5.6 35.6', '6.6 21, 6 27.6, 8.4 33.6')),
  ink('Balçaklar', YELLOW, ...both('4.4 38.4, 10.6 35.8')),
  ink('Kabzalar', AMBER, ...both('8.4 39.2, 10.4 43.6')),
];

/** A bumblebee in a helmet, charging with its lance. */
const beeKnight = (): TemplatePart[] => [
  ink('Kanatlar', ICE, '25.2 12.6, 20.4 6.4, 22.2 0.8, 27.4 1.6, 28.4 8z', '31 13.2, 32.2 5.4, 37.8 2, 41 6, 37 12.4z'),
  ink('Gövde', YELLOW, '19 17.2, 27 14.8, 35 18.4, 38.6 25, 35 31, 27 33.2, 19.4 30.4, 16.8 23.8z'),
  ink('Çizgiler', AMBER, '24.6 17.6, 22.6 24, 25 30.6', '31.6 18, 30 24, 32 30.6'),
  ink('İğne', RED, '40.4 25.4, 45.4 28.4'),
  ink('Miğfer', ICE, '14.4 30.4*, 4.4 30.4*, 3.4 21.4, 6.2 16.8, 10.6 15.4, 14.4 18, 15 24z'),
  ink('Miğfer yarığı', YELLOW, '5.8 21.8, 12.4 21.8'),
  ink('Nefeslik', ICE, '9 24.2, 9 28.2'),
  ink('Sorguç', RED, '10 13.2, 8.8 8.6, 12.4 5, 17.2 6.6, 17 11'),
  ink('Mızrak', AMBER, '33 38, -5 34.2'),
  ink('Mızrak ucu', ICE, '-7 32*, -13 33.4!, -7.4 36*'),
  ink('Flama', RED, '1 32.6, 0 27.4*, -6.4 28.6!, -3.4 31.4'),
  ink('Ayaklar', AMBER, '21.6 39.4, 20.4 43.4', '28.6 40.2, 28.4 44'),
];

/** A toadstool who brews potions, goggles and all. */
const mushroomAlchemist = (): TemplatePart[] => [
  ink('Şapka', RED, '2.6 20, 4.8 10.8, 12 4, 21 1.6, 30 4, 37.2 10.8, 39.4 20, 21 22.6z'),
  ink('Benekler', ICE, circ(11.6, 13.2, 2.4), circ(21.6, 8.4, 2.8), circ(31, 14.4, 2.2)),
  ink('Gövde', AMBER, '12.4 23.6, 11.6 32, 14.4 41.4*, 27.6 41.4*, 30.4 32, 29.6 23.6'),
  ink('Gözlük', YELLOW, circ(17, 27.6, 2.7), circ(25, 27.6, 2.7)),
  ink('Bıyık', ICE, '20.2 32.4, 17.4 31.8, 14.6 34.4', '21.8 32.4, 24.6 31.8, 27.4 34.4'),
  ink('Ağız', RED, '18.8 35.6, 21 36.8, 23.2 35.6'),
  ink('Kol', AMBER, '32.4 31.4, 37 29.4'),
  ink('Şişe', ICE, '39 24.6, 39 30, 35.4 37.4, 37 41.4*, 47 41.4*, 48.6 37.4, 45 30, 45 24.6'),
  ink('İksir', GREEN, '38.8 35, 42 33.8, 45.2 35', '39.4 38.6, 44.6 38.6'),
  ink('Buhar', GREEN, dot(42.2, 21.6), dot(45, 16.6), dot(42.4, 11.4)),
];

/** A wolf singing to the full moon. */
const moonWolf = (): TemplatePart[] => [
  ink('Ay', YELLOW, circ(28.6, 15.6, 13.6, 330)),
  ink('Ay lekeleri', AMBER, circ(35, 11, 1.9), circ(33.6, 19.6, 1.4)),
  ink(
    'Kurt',
    ICE,
    '6 43.4, 7.4 36.6, 12 31, 13.6 25.4, 12.4 20.6, 7 14!, 14.4 14.6!, 11.6 4.6!, 17 9.4, 22.6 12.4!, 30 10.8!, 27.6 17, 31.8 24.6, 34 33, 35.4 43.4',
  ),
  ink('Göz', RED, '17 14.4, 21.4 16.2'),
  ink('Tüyler', ICE, '17.2 23.6, 17.4 28, 15.4 32', '21 29, 21.2 33.4, 19.2 37.4', '14.6 36.6, 14.4 41.4'),
  ink('Sırt tüyleri', ICE, '26.4 23.6, 28.4 30, 29.4 37'),
  ink('Tepe', GREEN, '-1 45.4, 12 45.4', '15 45.4, 43 45.4'),
];

const item = maker('arena');

export const ARENA_CHAMPIONS: NeonTemplate[] = [
  item('kor-golemi', 'Kor Golemi', '🌋', 'Göğsündeki ocak hiç sönmez', golem()),
  item('kok-ata', 'Kök Ata', '🌳', 'Bin yaşında, hâlâ filiz verir', treeElder()),
  item('firtina-baykusu', 'Fırtına Baykuşu', '🦉', 'Gözünü kırpar, gök gürler', stormOwl()),
  item('col-kahini', 'Çöl Kâhini', '👁️', 'Yarını görür, bugünü söylemez', seer()),
  item('bataklik-samani', 'Bataklık Şamanı', '🐸', 'Yağmuru o çağırır', frogShaman()),
  item('demir-gergedan', 'Demir Gergedan', '🦏', 'Freni yok, kapı da kalmadı', rhino()),
  item('gece-tilkisi', 'Gece Tilkisi', '🦊', 'Sen fark ettiğinde çoktan gitti', nightFox()),
  item('mercan-kralice', 'Mercan Kraliçe', '🪸', 'Tacı canlı, saçları yüzer', reefQueen()),
  item('kemik-kaptan', 'Kemik Kaptan', '💀', 'Gemisini batıran dalgayı arıyor', boneCaptain()),
  item('ari-sovalye', 'Arı Şövalye', '🐝', 'Mızrak önde, vızıltı arkada', beeKnight()),
  item('mantar-simyaci', 'Mantar Simyacı', '🍄', 'Tarifi sorma, iç geç', mushroomAlchemist()),
  item('ay-kurdu', 'Ay Kurdu', '🐺', 'Dolunayda sahne onun', moonWolf()),
];
