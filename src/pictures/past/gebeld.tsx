import type { JSX } from 'react';
import { placeholder } from '../placeholder';

export default {
  // "gebeld": called (a phone with a ticked call in the list). PLACEHOLDER (4 December 2026): a tinted rounded
  // square with the word's emoji, until an illustrator draws it in the house style (docs/tekenstijl.md).
  'w.gebeld': placeholder('📞', 'past'),
} as Record<string, () => JSX.Element>;
