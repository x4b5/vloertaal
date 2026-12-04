import type { JSX } from 'react';
import { placeholder } from '../placeholder';

export default {
  // "gewerkt": worked (a worker wiping their forehead at the end of the day). PLACEHOLDER (4 December 2026): a tinted rounded
  // square with the word's emoji, until an illustrator draws it in the house style (docs/tekenstijl.md).
  'w.gewerkt': placeholder('👷', 'past'),
} as Record<string, () => JSX.Element>;
