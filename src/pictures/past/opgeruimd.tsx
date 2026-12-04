import type { JSX } from 'react';
import { placeholder } from '../placeholder';

export default {
  // "opgeruimd": tidied up (a tidy work place, the tools back on the wall). PLACEHOLDER (4 December 2026): a tinted rounded
  // square with the word's emoji, until an illustrator draws it in the house style (docs/tekenstijl.md).
  'w.opgeruimd': placeholder('🧹', 'past'),
} as Record<string, () => JSX.Element>;
