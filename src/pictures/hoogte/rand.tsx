import type { JSX } from 'react';
import { placeholder } from '../placeholder';

export default {
  // "de rand": a placeholder until the drawing is in.
  'w.rand': placeholder('⬇️', 'veilig5'),
} as Record<string, () => JSX.Element>;
