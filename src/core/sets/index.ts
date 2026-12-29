/** The themed sets of the gallery, in the order of its tabs. The first one opens the site. */
import type { NeonTemplate } from '../templates';
import type { ThemeSet } from './types';
import { ARENA } from './arena';
import { BIRDS } from './birds';
import { CIRCUIT } from './circuit';
import { FACTORY } from './factory';
import { MEDIEVAL } from './medieval';
import { TACTICAL } from './tactical';
import { UO } from './uo';

export type { SetSection, ThemeSet } from './types';

export const THEME_SETS: ThemeSet[] = [UO, BIRDS, MEDIEVAL, ARENA, TACTICAL, FACTORY, CIRCUIT];

export const templatesOf = (set: ThemeSet): NeonTemplate[] => set.sections.flatMap((s) => s.templates);
export const THEME_TEMPLATES: NeonTemplate[] = THEME_SETS.flatMap(templatesOf);
