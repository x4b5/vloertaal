import type { JSX } from 'react';
import { placeholder } from '../placeholder';

export default {
  // "wiebelen": a placeholder until the drawing is in.
  'w.wiebelen': placeholder('〰️', 'veilig5'),
} as Record<string, () => JSX.Element>;
