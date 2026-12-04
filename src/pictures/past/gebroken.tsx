import type { JSX } from 'react';
import { placeholder } from '../placeholder';

export default {
  // "gebroken": broken (a glass in pieces on the floor). PLACEHOLDER (4 December 2026): a tinted rounded
  // square with the word's emoji, until an illustrator draws it in the house style (docs/tekenstijl.md).
  'w.gebroken': placeholder('💔', 'past'),
} as Record<string, () => JSX.Element>;
