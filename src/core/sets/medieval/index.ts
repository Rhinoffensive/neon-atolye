/** The Middle Ages: people, war engines, trades, animals and coats of arms. */
import type { ThemeSet } from '../types';
import { MEDIEVAL_ARMS, MEDIEVAL_TRADES } from './buildings';
import { MEDIEVAL_ENGINES, MEDIEVAL_PEOPLE } from './units';

export const MEDIEVAL: ThemeSet = {
  id: 'orta',
  title: 'Orta Çağ',
  short: 'Orta Çağ',
  emoji: '🏰',
  hint: 'Kaleler, savaşçılar, kuşatma makineleri ve armalar: hepsi bu uygulama için çizildi.',
  sections: [
    { id: 'people', title: 'Savaşçılar ve halk', jump: 'Savaşçılar', templates: MEDIEVAL_PEOPLE },
    { id: 'engines', title: 'Kuşatma, filler ve gemiler', jump: 'Kuşatma', templates: MEDIEVAL_ENGINES },
    { id: 'trades', title: 'Binalar ve meslekler', jump: 'Binalar', templates: MEDIEVAL_TRADES },
    { id: 'arms', title: 'Hayvanlar ve armalar', jump: 'Armalar', templates: MEDIEVAL_ARMS },
  ],
};
