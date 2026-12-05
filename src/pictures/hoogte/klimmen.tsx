import type { JSX } from 'react';
import { placeholder } from '../placeholder';

export default {
  // "klimmen": a placeholder until the drawing is in.
  'w.klimmen': placeholder('🧗', 'veilig5'),
} as Record<string, () => JSX.Element>;
