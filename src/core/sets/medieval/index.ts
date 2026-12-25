/** The Middle Ages: people, war engines, trades, animals and coats of arms. */
import type { ThemeSet } from '../types';
import { AGE_NODS } from './nods';
import { MEDIEVAL_ARMS, MEDIEVAL_TRADES } from './buildings';
import { MEDIEVAL_ENGINES, MEDIEVAL_PEOPLE } from './units';

export const MEDIEVAL: ThemeSet = {
  id: 'orta',
  title: 'Age of Empires 2',
  short: 'Age of Empires 2',
  emoji: '🏰',
  hint: 'Age of Empires 2 oyuncularına selam. Çizimler özgün: oyunun kendi görselleri ve logosu kullanılmadı, resmî bir bağı yok.',
  sections: [
    { id: 'nods', title: 'Oyuncular bilir', jump: 'Oyuncular bilir', templates: AGE_NODS },
    { id: 'people', title: 'Savaşçılar ve halk', jump: 'Savaşçılar', templates: MEDIEVAL_PEOPLE },
    { id: 'engines', title: 'Kuşatma, filler ve gemiler', jump: 'Kuşatma', templates: MEDIEVAL_ENGINES },
    { id: 'trades', title: 'Binalar ve meslekler', jump: 'Binalar', templates: MEDIEVAL_TRADES },
    { id: 'arms', title: 'Hayvanlar ve armalar', jump: 'Armalar', templates: MEDIEVAL_ARMS },
  ],
};
