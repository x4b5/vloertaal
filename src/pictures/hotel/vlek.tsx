import { vlekkleed } from '../echt/slotronde4';
import type { JSX } from 'react';

export default {
  // "de vlek": the stain — a white tablecloth on a table, seen from above at a slant, with one big
  // brown coffee stain in the middle (a darker ring at its edge) and a few splashes.
  'w.vlek': () => vlekkleed(),
} as Record<string, () => JSX.Element>;
