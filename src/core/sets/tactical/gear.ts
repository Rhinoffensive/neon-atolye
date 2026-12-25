/**
 * Field kit of a squad that exists only here: generic equipment, every piece an original drawing.
 * GREEN stands for painted metal and cloth, ICE for steel, glass and smoke, AMBER for leather, wood and
 * webbing, RED for alarms and explosives, YELLOW for pins, light and warnings.
 */
import type { NeonTemplate, TemplatePart } from '../../templates';
import { AMBER, GREEN, ICE, RED, YELLOW, both, circ, dot, ink, maker, shift } from '../kit';

/** Helmet down, night vision on. */
const nightVision = (): TemplatePart[] => [
  ink('Kask', GREEN, '6 20.4, 7 11, 13.6 4, 22 1.8, 30.4 4, 37 11, 38 20.4'),
  ink('Kask kenarı', GREEN, ...both('5.4 23, 10.4 18.4, 16 16.8')),
  ink('Montaj', ICE, '25.2 13.4*, 18.8 13.4*, 18.8 7.4*, 25.2 7.4*z', '22 15.6, 22 20.4'),
  ink('Tüpler', ICE, ...both(circ(15.8, 24.6, 4.8))),
  ink('Mercekler', GREEN, ...both(circ(15.8, 24.6, 2.1))),
  ink('Yüz', AMBER, '9 27.4, 10.4 33.4, 15 39, 22 41, 29 39, 33.6 33.4, 35 27.4'),
  ink('Ağız', AMBER, '18.4 33.6, 22 34.8, 25.6 33.6'),
  ink('Kayışlar', RED, ...both('6 26, 7.2 33.4, 11.4 39.4')),
];

/** A hand radio, somebody on the line. */
const radio = (): TemplatePart[] => [
  ink('Gövde', GREEN, '31 43*, 13 43*, 13 16.4*, 31 16.4*z'),
  ink('Anten', AMBER, '17 14.2, 17 0'),
  ink('Ses düğmesi', AMBER, '24 14.2, 24 10.8*, 28.6 10.8*, 28.6 14.2'),
  ink('Ekran', YELLOW, '27.8 24.6*, 16.2 24.6*, 16.2 19.4*, 27.8 19.4*z'),
  ink('Hoparlör', ICE, '17 28.4, 27 28.4', '17 31.8, 27 31.8', '17 35.2, 27 35.2'),
  ink('Tuşlar', RED, dot(18.4, 39.2), dot(25.6, 39.2)),
  ink('Bas konuş', RED, '10.6 21.4, 10.6 29.4'),
  ink('Dalgalar', ICE, '13 6.8, 11.2 3, 13 -0.8', '9 9.4, 6 3, 9 -3.4', '21 6.8, 22.8 3, 21 -0.8', '25 7.6, 28 3, 25 -3.4'),
];

/** A smoke can doing its job. */
const smokeCan = (): TemplatePart[] => [
  ink('Kutu', GREEN, '30 43*, 14 43*, 14 20*, 30 20*z'),
  ink('Şeritler', AMBER, '16.4 25, 27.6 25', '16.4 38.4, 27.6 38.4'),
  ink('Ok', YELLOW, '18.4 33.4, 22 29.6*, 25.6 33.4'),
  ink('Kapak', ICE, '18.4 17.8, 18.4 14*, 25.6 14*, 25.6 17.8'),
  ink('Mandal', ICE, '28 14, 32.6 16.4, 33.6 27'),
  ink('Pim', YELLOW, circ(12.6, 14.4, 2.6)),
  ink(
    'Duman',
    ICE,
    '20.4 11.6, 13.4 10.6, 10.6 6, 13.6 1.4*, 15.4 -3.6, 20.6 -5, 24.2 -1.6*, 29.4 -3.4, 33.8 0.4, 32.6 5.2*, 34.6 9.4, 30.4 12, 25 11.6',
  ),
  ink('Dumanın içi', ICE, '17.4 7.4, 16.4 3.6, 19.4 1.4', '27.8 7.6, 29 4.4, 26.2 2'),
];

/** A field grenade, pin already pulled. */
const grenade = (): TemplatePart[] => [
  ink('Gövde', GREEN, '22 15, 14.2 17.4, 10 25.6, 12.4 36, 22 42, 31.6 36, 34 25.6, 29.8 17.4z'),
  ink('Dilimler', GREEN, '17.4 19.6, 15 26.4, 17 35.6', '26.6 19.6, 29 26.4, 27 35.6', '18.6 24.4, 25.4 24.4', '18.2 29.6, 25.8 29.6', '19.4 34.8, 24.6 34.8'),
  ink('Boyun', ICE, '18.4 12.8, 18.4 8.4*, 25.6 8.4*, 25.6 12.8'),
  ink('Mandal', ICE, '20.6 5.8, 29.6 6.4, 35.4 11.4, 37.4 20.6'),
  ink('Pim', YELLOW, circ(8.4, 9.4, 3.4)),
  ink('Pimin teli', YELLOW, '12.8 9.8, 16.4 10'),
  ink('Telaş', RED, '40.4 14, 43.6 12', '41.4 19.6, 45.4 19.6', '37.8 6.6, 40.6 3.8'),
];

/** Three sticks, one alarm clock. */
const timeBomb = (): TemplatePart[] => [
  ink('Lokumlar', RED, ...both('13.4 43*, 5.6 43*, 5.6 14*, 13.4 14*z'), '17.8 19.4, 17.8 14*, 26.2 14*, 26.2 19.4', '17.8 38, 17.8 43*, 26.2 43*, 26.2 38'),
  ink('Saat', ICE, circ(22, 28.6, 6.6)),
  ink('Akrep yelkovan', YELLOW, '22 24.2, 22 28.8*, 25.6 30.6'),
  ink('Tik tak', AMBER, ...both('2.8 22, 0.6 28.6, 2.8 35')),
  ink('Fitil', AMBER, '22 11.6, 20 8, 24.4 4.4, 22.6 0.4'),
  ink('Kıvılcım', YELLOW, '22.6 -2.4, 22.6 -6', '25.6 -1.4, 28.6 -3.6', '19.6 -1.4, 16.6 -3.6'),
];

/** Four wires and a pair of pliers: which one? */
const wireCutter = (): TemplatePart[] => [
  ink('Sarı tel', YELLOW, '0 0, 1.6 12, -1.2 26, 0.6 43'),
  ink('Yeşil tel', GREEN, '7 0, 5.6 13, 8.4 27, 6.8 43'),
  ink('Kırmızı tel', RED, '14 0, 15.6 8, 14 16', '14 28, 15.6 36, 14 43'),
  ink('Kıvılcım', YELLOW, '16.8 22, 12 22', '17.4 18.4, 20 15', '17.4 25.6, 20 29'),
  ink('Çeneler', ICE, '35.4 20, 32 14, 26.4 12.4, 21.4 18.6!, 27.4 19.2, 33 21.2', '35.4 25.6, 32 31.6, 26.4 33.2, 21.4 27!, 27.4 26.4, 33 24.4'),
  ink('Mil', YELLOW, dot(37.4, 22.8)),
  ink('Saplar', RED, '38.2 18.8, 43.4 12, 52 8.6*, 53.4 12.2*, 45.8 15.8, 40.6 21.2', '38.2 26.8, 43.4 33.6, 52 37*, 53.4 33.4*, 45.8 29.8, 40.6 24.4'),
];

/** A field knife with a cord on its handle. */
function fieldKnife(): TemplatePart[] {
  const at = (...paths: string[]) => paths.map((p) => shift(p, 17, 27, 1, -45));
  return [
    ink('Namlu', ICE, ...at('1.4 3.6*, 1.4 -3.6*, 17 -3.6, 22 -1.4, 31 3.6!z')),
    ink('Oluk', ICE, ...at('4.6 -0.4, 17 -0.4')),
    ink('Balçak', YELLOW, ...at('-1.4 -6.4, -1.4 6.4')),
    ink('Kabza', AMBER, ...at('-4 -2.8*, -17 -2.8*, -17 2.8*, -4 2.8*z', '-7 0, -14 0')),
    ink('Topuz', YELLOW, ...at('-19.4 -3, -19.4 3')),
    ink('Kordon', RED, '1.8 38.6, -1.4 42.6, 3 45.6, 8.6 43.4, 13 46.4'),
    ink('Parıltı', YELLOW, '31.6 24.4, 35.4 28', '21 6, 24.4 9.6'),
  ];
}

/** Two tags on one chain. */
function dogTags(): TemplatePart[] {
  const tag = '6 5, 4.4 10, -4.4 10, -6 5, -6 -6, -4.4 -11, 4.4 -11, 6 -6z';
  const lines = (n: number) => Array.from({ length: n }, (_, i) => `-3.2 ${-3 + 3.4 * i}, ${i === n - 1 ? 1.2 : 3.2} ${-3 + 3.4 * i}`);
  const front = (p: string) => shift(p, 30.6, 32, 1, -12);
  const back = (p: string) => shift(p, 13, 30, 1, 14);
  return [
    ink('Zincir', YELLOW, '15.6 17.6, 10 10, 12.4 3, 22 0, 31.6 3, 34 10, 28 19.4'),
    ink('Künyeler', ICE, front(tag), back(tag)),
    ink('Delikler', AMBER, front(dot(0, -7.6)), back(dot(0, -7.6))),
    ink('Yazılar', GREEN, ...lines(4).map(front), ...lines(4).map(back)),
  ];
}

/** Supplies on their way down. */
const airdrop = (): TemplatePart[] => [
  ink('Paraşüt', RED, '2 17, 5 7.6, 13 1, 22 -1, 31 1, 39 7.6, 42 17'),
  ink('Dilimler', ICE, ...both('13.2 15, 15 7, 19.4 1.8')),
  ink('Etek', RED, '3 19.4, 7.6 16.6, 12.4 19.4', '14.2 19.4, 22 16.6, 29.8 19.4', '31.6 19.4, 36.4 16.6, 41 19.4'),
  ink('İpler', AMBER, ...both('3.6 21.8, 15.4 32.4', '13.4 21.8, 19 31.8')),
  ink('Sandık', AMBER, '31 44*, 13 44*, 13 34.6*, 31 34.6*z'),
  ink('İşaret', GREEN, '18.4 39.3, 25.6 39.3'),
  ink('Bulutlar', ICE, '-3 30, 0.6 27.4, 4 29.4, 7.6 28.6', '38 30, 41.6 27.4, 45 29.4, 48.4 28.6'),
];

/** A helicopter searching with its light. */
const helicopter = (): TemplatePart[] => [
  ink('Gövde', GREEN, '2.6 23.4, 5.6 17.8, 12.6 14.6, 23 14.6, 28.6 18.6, 46 18.6*, 46 21.8*, 29 25, 24.4 30, 12.6 30.6, 5 28.6z'),
  ink('Cam', ICE, '15 24.4*, 6.6 24.4, 9 19.4, 15 18*z'),
  ink('Kapı', AMBER, '24 27*, 18 27*, 18 18*, 24 18*z'),
  ink('Pervane', ICE, '-4 8, 17 8', '21.4 8, 42 8'),
  ink('Mil', AMBER, '19.2 12.4, 19.2 6.8'),
  ink('Kuyruk pervanesi', YELLOW, circ(48.4, 13.4, 3)),
  ink('Kızaklar', AMBER, '3 36.6, 5.6 38.6, 29 38.6', '11 33, 10 36.4', '23 33, 24 36.4'),
  ink('Projektör', YELLOW, '1 30.6, -7 42', '4.6 32.6, 0.4 43.6'),
];

/** North is where the needle says. */
const compass = (): TemplatePart[] => [
  ink('Halka', AMBER, circ(22, 1.4, 2.8)),
  ink('Kasa', YELLOW, circ(22, 25, 18.4)),
  ink('Kadran', ICE, circ(22, 25, 14.6, 270)),
  ink('Kuzey', RED, '22 12.4*, 26.4 23.8*, 17.6 23.8*z'),
  ink('Güney', ICE, '22 37.6*, 17.6 26.2*, 26.4 26.2*z'),
  ink('Yönler', GREEN, ...both('10 25, 14.4 25', '13.8 16.8, 16.4 19.4', '13.8 33.2, 16.4 30.6')),
];

/** A cardboard sentry on the range, and a tidy group. */
const rangeTarget = (): TemplatePart[] => [
  ink('Silüet', ICE, '38 43*, 6 43*, 6 27.6, 10 20.6, 16.6 17.6, 14.8 12.6, 15.4 5.6, 22 2, 28.6 5.6, 29.2 12.6, 27.4 17.6, 34 20.6, 38 27.6z'),
  ink('Baş halkası', RED, circ(22, 10.2, 3)),
  ink('Göğüs halkaları', RED, circ(22, 30.6, 9.2), circ(22, 30.6, 3.6)),
  ink('Vuruşlar', YELLOW, dot(22, 30.6), dot(26.2, 25.9), dot(33.6, 38.6), dot(10.2, 38)),
  ink('Ayak', AMBER, ...both('14 45.4, 14 49.4')),
];

/** The dog of the squad; does not take orders from anyone else. */
const squadDog = (): TemplatePart[] => [
  ink('Kulaklar', AMBER, ...both('11 15, 7.4 2.6!, 18.2 8.8')),
  ink('Baş', AMBER, '19.8 9, 24.2 9', ...both('9.8 17.4, 8.4 24.6, 13 30.8, 15.4 36.6, 21 39')),
  ink('Kulak içleri', RED, ...both('11.8 11, 10.8 7*, 14.8 9')),
  ink('Kaş çizgisi', AMBER, ...both('20 12.8, 19.6 19, 15.4 25.8')),
  ink('Gözler', YELLOW, ...both(dot(14.2, 19))),
  ink('Burun', ICE, '18.4 25.6, 22 24.2, 25.6 25.6, 22 30z'),
  ink('Dil', RED, '20.2 32.4, 20.4 35, 22 36.2, 23.6 35, 23.8 32.4'),
  ink('Tasma', GREEN, '11.6 37.4, 16 42, 22 43.6, 28 42, 32.4 37.4'),
  ink('Künye', YELLOW, circ(22, 47.6, 1.9)),
];

/** A scope that found a rubber duck. */
const duckInScope = (): TemplatePart[] => [
  ink('Dürbün', ICE, circ(22, 22, 20)),
  ink('Ayar çizgileri', RED, '22 4.4, 22 9', '22 35.6, 22 39.6', '4.4 22, 8.4 22', '35.6 22, 39.6 22'),
  ink('Ördek', YELLOW, '18 21.4, 16 17.8, 17.4 13.4, 21.6 11.8, 25.6 14, 26 18.6, 24.6 21.6, 28.6 23.2, 34 21, 33 28.6, 27 32.6, 17 32.6, 11.4 28.6, 12.4 23.6z'),
  ink('Gaga', RED, '13.8 15.4, 9.6 17*, 13.6 19.2'),
  ink('Göz', ICE, dot(20.8, 16.4)),
  ink('Kanat', AMBER, '19 25.6, 23.4 28.8, 28.4 26.2'),
];

/** A padded vest with everything in its pockets. */
const vest = (): TemplatePart[] => [
  ink('Yelek', GREEN, '8 43*, 8 24, 12.6 17.4, 11 3*, 16.4 3*, 17.4 9.4, 22 12, 26.6 9.4, 27.6 3*, 33 3*, 31.4 17.4, 36 24, 36 43*z'),
  ink('Göğüs paneli', AMBER, '30 27*, 14 27*, 14 18.6*, 30 18.6*z'),
  ink('Cepler', AMBER, '15.2 40.6*, 10.4 40.6*, 10.4 30.4*, 15.2 30.4*z', '24.4 40.6*, 19.6 40.6*, 19.6 30.4*, 24.4 30.4*z', '33.6 40.6*, 28.8 40.6*, 28.8 30.4*, 33.6 30.4*z'),
  ink('Yıldız', YELLOW, circ(22, 22.8, 2.2)),
];

const item = maker('taktik');

export const TACTICAL_GEAR: NeonTemplate[] = [
  item('gece-gorusu', 'Gece Görüşü', '🥽', 'Karanlık ona yeşil', nightVision()),
  item('telsiz', 'Telsiz', '📻', 'Anlaşıldı, tamam', radio()),
  item('sis-kutusu', 'Sis Kutusu', '💨', 'Şimdi görürsün, şimdi görmezsin', smokeCan()),
  item('el-bombasi', 'El Bombası', '🟢', 'Pim çıktı, sayma başladı', grenade()),
  item('saatli', 'Saatli Bomba', '⏰', 'Bu alarm ertelenmez', timeBomb()),
  item('hangi-tel', 'Hangi Tel?', '✂️', 'Umarım kırmızıydı', wireCutter()),
  item('arazi-bicagi', 'Arazi Bıçağı', '🔪', 'İp keser, konserve açar', fieldKnife()),
  item('kunye', 'Künye', '🏷️', 'Birini sakla, birini ver', dogTags()),
  item('erzak', 'Erzak Paraşütü', '🪂', 'Rüzgâr yan taraftan esiyor', airdrop()),
  item('helikopter', 'Helikopter', '🚁', 'Işığı görürsen geç kaldın', helicopter()),
  item('pusula', 'Pusula', '🧭', 'Sinyal gider, o kalır', compass()),
  item('poligon', 'Poligon', '🎯', 'İki kaçak, iki tam isabet', rangeTarget()),
  item('ekip-kopegi', 'Ekip Köpeği', '🐕', 'Rütbesi herkesten yüksek', squadDog()),
  item('durbun', 'Dürbündeki Ördek', '🦆', 'Hedef tespit edildi: vak', duckInScope()),
  item('yelek', 'Taktik Yelek', '🦺', 'Üç cep, hepsinde çikolata', vest()),
];
