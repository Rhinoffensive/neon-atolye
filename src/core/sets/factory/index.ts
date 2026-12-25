/** Factory and railway: what moves things about and what makes them. */
import type { ThemeSet } from '../types';
import { FACTORY_MACHINES, FACTORY_TRANSPORT } from './machines';

export const FACTORY: ThemeSet = {
  id: 'fabrika',
  title: 'Fabrika',
  short: 'Fabrika',
  emoji: '⚙️',
  hint: 'Bantlar, robotlar, pompalar ve dişliler: hepsi bu uygulama için çizildi.',
  sections: [
    { id: 'transport', title: 'Bantlar, raylar ve robotlar', jump: 'Taşıma', templates: FACTORY_TRANSPORT },
    { id: 'machines', title: 'Makineler ve enerji', jump: 'Makineler', templates: FACTORY_MACHINES },
  ],
};
