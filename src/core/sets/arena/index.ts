/** A fantasy arena of our own: its champions and their relics. */
import type { ThemeSet } from '../types';
import { ARENA_CHAMPIONS } from './champions';
import { ARENA_RELICS } from './relics';

export const ARENA: ThemeSet = {
  id: 'arena',
  title: 'Arena',
  short: 'Arena',
  emoji: '🌋',
  hint: 'Kendi kahramanlarımız ve yadigârları: hepsi bu uygulama için tasarlandı.',
  sections: [
    { id: 'champions', title: 'Kahramanlar', jump: 'Kahramanlar', templates: ARENA_CHAMPIONS },
    { id: 'relics', title: 'Yadigârlar', jump: 'Yadigârlar', templates: ARENA_RELICS },
  ],
};
