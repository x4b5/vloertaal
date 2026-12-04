import type { JSX } from 'react';
import { placeholder } from '../placeholder';

export default {
  // "geholpen": helped (two colleagues carrying a box together). PLACEHOLDER (4 December 2026): a tinted rounded
  // square with the word's emoji, until an illustrator draws it in the house style (docs/tekenstijl.md).
  'w.geholpen': placeholder('🤝', 'past'),
} as Record<string, () => JSX.Element>;
