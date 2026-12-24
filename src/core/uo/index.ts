/**
 * The Ultima Online set as the gallery lists it: items, reagents, then the spellbook circle by
 * circle. Every drawing can be built on its own from the strip on hand.
 */
import type { NeonTemplate } from '../templates';
import { UO_ITEMS, UO_REAGENTS } from './items';
import { UO_SPELLS } from './spells';

export { UO_SPELLS };

export interface UoSection {
  id: string;
  title: string;
  /** heading in the game's own words */
  note?: string;
  /** label of the button that jumps to it */
  jump: string;
  templates: NeonTemplate[];
}

const CIRCLES = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth'];

export const UO_SECTIONS: UoSection[] = [
  { id: 'items', title: 'Eşyalar ve karakterler', jump: 'Eşyalar', templates: UO_ITEMS },
  { id: 'reagents', title: 'Reagentlar', jump: 'Reagentlar', templates: UO_REAGENTS },
  ...CIRCLES.map((name, i) => ({
    id: `circle-${i + 1}`,
    title: `${i + 1}. çember`,
    note: `${name} Circle`,
    jump: `${i + 1}`,
    templates: UO_SPELLS.slice(8 * i, 8 * i + 8),
  })),
];

export const UO_TEMPLATES: NeonTemplate[] = UO_SECTIONS.flatMap((s) => s.templates);
