import type { JSX } from 'react';
import { pantry } from '../echt/tweeendertigste';

export default {
  // "de pantry": the small kitchen of an office, against its tiled wall.
  'w.pantry': pantry,
} as Record<string, () => JSX.Element>;
