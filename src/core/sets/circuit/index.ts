/** "Devre Pazarı": parts, gadgets, the workshop and its people, and the tiles on the break table. */
import type { ThemeSet } from '../types';
import { SHENZHEN_NODS } from './nods';
import { CIRCUIT_GADGETS, CIRCUIT_PARTS, CIRCUIT_TILES, CIRCUIT_WORKSHOP } from './drawings';

export const CIRCUIT: ThemeSet = {
  id: 'devre',
  title: 'SHENZHEN I/O',
  short: 'SHENZHEN I/O',
  emoji: '🔌',
  hint: 'SHENZHEN I/O oyuncularına selam. Çizimler özgün: oyunun kendi görselleri ve logosu kullanılmadı, resmî bir bağı yok.',
  sections: [
    { id: 'nods', title: 'Oyuncular bilir', jump: 'Oyuncular bilir', templates: SHENZHEN_NODS },
    { id: 'parts', title: 'Parçalar', jump: 'Parçalar', templates: CIRCUIT_PARTS },
    { id: 'gadgets', title: 'İcatlar', jump: 'İcatlar', templates: CIRCUIT_GADGETS },
    { id: 'workshop', title: 'Atölye ve çalışanları', jump: 'Atölye', templates: CIRCUIT_WORKSHOP },
    { id: 'tiles', title: 'Mola masası', jump: 'Taşlar', templates: CIRCUIT_TILES },
  ],
};
