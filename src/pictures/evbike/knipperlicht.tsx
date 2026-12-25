import type { JSX } from 'react';
import { knipperlicht } from '../echt/weg';

export default {
  // "het knipperlicht": the indicator — a blue car seen from the front: windscreen, bonnet, grille, two
  // headlights and at each outer corner a small orange indicator. The one on the left is lit, with short
  // orange rays; the one on the right is off.
  'w.knipperlicht': knipperlicht,
} as Record<string, () => JSX.Element>;
