/** "Devre Pazarı": parts, gadgets, the workshop and its people, and the tiles on the break table. */
import type { ThemeSet } from '../types';
import { CIRCUIT_GADGETS, CIRCUIT_PARTS, CIRCUIT_TILES, CIRCUIT_WORKSHOP } from './drawings';

export const CIRCUIT: ThemeSet = {
  id: 'devre',
  title: 'Devre Pazarı',
  short: 'Devre Pazarı',
  emoji: '🔌',
  hint: 'Elektronik atölyesinden parçalar, icatlar ve çalışanlar; mola masasında mahjong taşları. Hepsi bu uygulama için çizildi.',
  sections: [
    { id: 'parts', title: 'Parçalar', jump: 'Parçalar', templates: CIRCUIT_PARTS },
    { id: 'gadgets', title: 'İcatlar', jump: 'İcatlar', templates: CIRCUIT_GADGETS },
    { id: 'workshop', title: 'Atölye ve çalışanları', jump: 'Atölye', templates: CIRCUIT_WORKSHOP },
    { id: 'tiles', title: 'Mola masası', jump: 'Taşlar', templates: CIRCUIT_TILES },
  ],
};
