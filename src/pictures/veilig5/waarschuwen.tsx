import type { JSX } from 'react';
import { placeholder } from '../placeholder';

export default {
  // PLACEHOLDER (5 December 2026) until it is drawn in the house style (docs/tekenstijl.md).
  'w.waarschuwen': placeholder('📢', 'veilig5'),
} as Record<string, () => JSX.Element>;
