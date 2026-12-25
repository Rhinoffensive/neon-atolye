/** A squad that exists only here: its kit and the signs behind its desks. */
import type { ThemeSet } from '../types';
import { CS_NODS } from './nods';
import { TACTICAL_GEAR } from './gear';
import { TACTICAL_SIGNS } from './signs';

export const TACTICAL: ThemeSet = {
  id: 'taktik',
  title: 'Counter-Strike',
  short: 'Counter-Strike',
  emoji: '🥽',
  hint: 'Counter-Strike oyuncularına selam. Çizimler özgün: oyunun kendi görselleri ve logosu kullanılmadı, resmî bir bağı yok.',
  sections: [
    { id: 'nods', title: 'Oyuncular bilir', jump: 'Oyuncular bilir', templates: CS_NODS },
    { id: 'gear', title: 'Ekipman', jump: 'Ekipman', templates: TACTICAL_GEAR },
    { id: 'signs', title: 'Oyuncu tabelaları', jump: 'Tabelalar', templates: TACTICAL_SIGNS },
  ],
};
