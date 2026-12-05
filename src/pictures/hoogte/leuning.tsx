import type { JSX } from 'react';
import { placeholder } from '../placeholder';

export default {
  // "de leuning": a placeholder until the drawing is in.
  'w.leuning': placeholder('🚧', 'veilig5'),
} as Record<string, () => JSX.Element>;
