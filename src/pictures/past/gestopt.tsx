import type { JSX } from 'react';
import { placeholder } from '../placeholder';

export default {
  // "gestopt": stopped (a machine with a red light, no movement). PLACEHOLDER (4 December 2026): a tinted rounded
  // square with the word's emoji, until an illustrator draws it in the house style (docs/tekenstijl.md).
  'w.gestopt': placeholder('🛑', 'past'),
} as Record<string, () => JSX.Element>;
