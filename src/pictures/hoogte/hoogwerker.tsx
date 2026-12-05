import type { JSX } from 'react';
import { placeholder } from '../placeholder';

export default {
  // "de hoogwerker": a placeholder until the drawing is in.
  'w.hoogwerker': placeholder('🏗️', 'veilig5'),
} as Record<string, () => JSX.Element>;
