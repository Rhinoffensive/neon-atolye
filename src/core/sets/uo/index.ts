/**
 * The Ultima Online set as the gallery lists it: items, reagents, then the spellbook circle by
 * circle. Every drawing can be built on its own from the strip on hand.
 */
import type { ThemeSet } from '../types';
import { UO_ITEMS, UO_REAGENTS } from './items';
import { UO_SIGNS } from './signs';
import { UO_SPELLS } from './spells';

export { UO_SPELLS };

const CIRCLES = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth'];

export const UO: ThemeSet = {
  id: 'uo',
  title: 'Ultima Online',
  short: 'Ultima Online',
  emoji: '⚔️',
  hint: 'Büyüler ve eşyalar oyunun ikonlarının üstünden çizildi; amblem ve sözler kendi çizimimiz, oyunun logosu değil.',
  sections: [
    { id: 'signs', title: 'Amblem ve sözler', jump: 'Amblem', templates: UO_SIGNS },
    { id: 'items', title: 'Eşyalar ve karakterler', jump: 'Eşyalar', templates: UO_ITEMS },
    { id: 'reagents', title: 'Reagentlar', jump: 'Reagentlar', templates: UO_REAGENTS },
    ...CIRCLES.map((name, i) => ({
      id: `circle-${i + 1}`,
      title: `${i + 1}. çember`,
      note: `${name} Circle`,
      jump: `${i + 1}`,
      templates: UO_SPELLS.slice(8 * i, 8 * i + 8),
    })),
  ],
};
