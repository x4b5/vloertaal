import type { JSX } from 'react';
import { placeholder } from '../placeholder';

export default {
  // "schoongemaakt": cleaned (a shiny floor with a mop beside it). PLACEHOLDER (4 December 2026): a tinted rounded
  // square with the word's emoji, until an illustrator draws it in the house style (docs/tekenstijl.md).
  'w.schoongemaakt': placeholder('🧽', 'past'),
} as Record<string, () => JSX.Element>;
