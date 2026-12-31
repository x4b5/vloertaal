import type { JSX } from 'react';
import { kanMaat } from '../echt/drieentwintigste';

export default {
  // "de maatbeker": the measuring cup — a clear jug with a lip, a handle and a scale, half full.
  'w.maatbeker': kanMaat,
} as Record<string, () => JSX.Element>;
