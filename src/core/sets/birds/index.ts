/**
 * Birds of Anatolia and New Zealand, every one at three levels of detail, and seven that move.
 * Poses and proportions were studied on plates in the public domain: Naumann's "Naturgeschichte der Vögel
 * Mitteleuropas", Hardwicke's chukar and Keulemans' plates for Buller's "A History of the Birds of New
 * Zealand" (1888); crane and swallow in flight on photographs. Every line is our own.
 */
import type { ThemeSet } from '../types';
import { ANATOLIAN_BIRDS } from './anatolia';
import { MOVING_ANATOLIA, MOVING_NEW_ZEALAND } from './moving';
import { NEW_ZEALAND_BIRDS } from './newzealand';
import { LEVELS } from './levels';

export const BIRDS: ThemeSet = {
  id: 'kus',
  title: 'Kuş',
  short: 'Kuşlar',
  emoji: '🐦',
  hint: 'Her kuş üç detay seviyesinde: Sade, Orta, Detaylı. Seviyeyi panodayken de değiştirebilirsin.',
  sections: [
    {
      id: 'anadolu',
      title: 'Anadolu kuşları',
      jump: '🌾 Anadolu',
      columns: LEVELS.length,
      templates: ANATOLIAN_BIRDS,
    },
    {
      id: 'nz',
      title: 'Yeni Zelanda kuşları',
      jump: '🌿 Yeni Zelanda',
      columns: LEVELS.length,
      templates: NEW_ZEALAND_BIRDS,
    },
    {
      id: 'hareketli',
      title: 'Hareketli kuşlar',
      note: 'Hareket eden parça üç kez çizildi, her biri kontrolcünün bir çıkışında. Önizleme → 🎛 Kumanda → ▶ ile oynar.',
      jump: '🎛 Hareketli',
      columns: LEVELS.length,
      templates: [...MOVING_ANATOLIA, ...MOVING_NEW_ZEALAND],
    },
  ],
};
