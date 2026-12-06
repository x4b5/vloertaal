import type { JSX } from 'react';
import { placeholder } from '../placeholder';

export default {
  // PLACEHOLDER (6 December 2026) until it is drawn in the house style (docs/tekenstijl.md): de veiligheidskast.
  'w.veiligheidskast': placeholder('🗄️', 'stock'),
} as Record<string, () => JSX.Element>;
