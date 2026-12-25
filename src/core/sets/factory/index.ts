/** Factory and railway: what moves things about and what makes them. */
import type { ThemeSet } from '../types';
import { FACTORIO_NODS } from './nods';
import { FACTORY_MACHINES, FACTORY_TRANSPORT } from './machines';

export const FACTORY: ThemeSet = {
  id: 'fabrika',
  title: 'Factorio',
  short: 'Factorio',
  emoji: '⚙️',
  hint: 'Factorio oyuncularına selam. Çizimler özgün: oyunun kendi görselleri ve logosu kullanılmadı, resmî bir bağı yok.',
  sections: [
    { id: 'nods', title: 'Oyuncular bilir', jump: 'Oyuncular bilir', templates: FACTORIO_NODS },
    { id: 'transport', title: 'Bantlar, raylar ve robotlar', jump: 'Taşıma', templates: FACTORY_TRANSPORT },
    { id: 'machines', title: 'Makineler ve enerji', jump: 'Makineler', templates: FACTORY_MACHINES },
  ],
};
