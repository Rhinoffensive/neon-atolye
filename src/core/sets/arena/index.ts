/** A fantasy arena of our own: its champions and their relics. */
import type { ThemeSet } from '../types';
import { DOTA_NODS } from './nods';
import { ARENA_CHAMPIONS } from './champions';
import { ARENA_RELICS } from './relics';

export const ARENA: ThemeSet = {
  id: 'arena',
  title: 'DOTA',
  short: 'DOTA',
  emoji: '🌋',
  hint: 'DOTA oyuncularına selam. Çizimler özgün: oyunun kendi görselleri ve logosu kullanılmadı, resmî bir bağı yok.',
  sections: [
    { id: 'nods', title: 'Oyuncular bilir', jump: 'Oyuncular bilir', templates: DOTA_NODS },
    { id: 'champions', title: 'Kendi kahramanlarımız', jump: 'Kahramanlar', templates: ARENA_CHAMPIONS },
    { id: 'relics', title: 'Yadigârlar', jump: 'Yadigârlar', templates: ARENA_RELICS },
  ],
};
