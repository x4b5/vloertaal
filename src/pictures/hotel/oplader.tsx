import type { JSX } from 'react';
import { laadset } from '../echt/vijfentwintigste';

export default {
  // "de oplader": the charger — a white plug with a cable to a phone that shows a full green battery.
  'w.oplader': laadset,
} as Record<string, () => JSX.Element>;
