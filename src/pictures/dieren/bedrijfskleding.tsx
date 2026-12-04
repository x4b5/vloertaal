import type { JSX } from 'react';
import { placeholder } from '../placeholder';

export default {
  // PLACEHOLDER (4 December 2026) until it is drawn in the house style (docs/tekenstijl.md).
  'w.bedrijfskleding': placeholder('👕', 'extra4'),
} as Record<string, () => JSX.Element>;
