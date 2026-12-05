import type { JSX } from 'react';
import { placeholder } from '../placeholder';

export default {
  // "de trede": a placeholder until the drawing is in.
  'w.trede': placeholder('🪜', 'veilig5'),
} as Record<string, () => JSX.Element>;
