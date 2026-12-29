import type { NeonTemplate } from '../templates';

export interface SetSection {
  id: string;
  title: string;
  note?: string;
  /** label of the button that jumps to it */
  jump: string;
  /** cards per row, when those of a row belong together (one bird at three levels of detail) */
  columns?: number;
  templates: NeonTemplate[];
}

/** Drawings of one theme; a tab of the gallery. */
export interface ThemeSet {
  /** prefix of the template ids */
  id: string;
  title: string;
  /** what fits on the tab */
  short: string;
  emoji: string;
  /** where the drawings come from */
  hint: string;
  sections: SetSection[];
}
