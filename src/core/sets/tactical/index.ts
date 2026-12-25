/** A squad that exists only here: its kit and the signs behind its desks. */
import type { ThemeSet } from '../types';
import { TACTICAL_GEAR } from './gear';
import { TACTICAL_SIGNS } from './signs';

export const TACTICAL: ThemeSet = {
  id: 'taktik',
  title: 'Taktik Ekip',
  short: 'Taktik',
  emoji: '🥽',
  hint: 'Sahadaki ekipman ve oyuncu masasının tabelaları: hepsi bu uygulama için çizildi.',
  sections: [
    { id: 'gear', title: 'Ekipman', jump: 'Ekipman', templates: TACTICAL_GEAR },
    { id: 'signs', title: 'Oyuncu tabelaları', jump: 'Tabelalar', templates: TACTICAL_SIGNS },
  ],
};
