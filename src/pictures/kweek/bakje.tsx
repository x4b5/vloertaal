import type { JSX } from 'react';
import { tomatenbakje } from '../echt/vijfentwintigste';

export default {
  // "het bakje": the punnet — a green cardboard punnet full of cherry tomatoes.
  'w.bakje': tomatenbakje,
} as Record<string, () => JSX.Element>;
