import type { JSX } from 'react';
import { placeholder } from '../placeholder';

export default {
  // "gecontroleerd": checked (a list with every line ticked). PLACEHOLDER (4 December 2026): a tinted rounded
  // square with the word's emoji, until an illustrator draws it in the house style (docs/tekenstijl.md).
  'w.gecontroleerd': placeholder('☑️', 'past'),
} as Record<string, () => JSX.Element>;
