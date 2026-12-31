import { rechtsKruis } from '../echt/vijftiende';
import type { JSX } from 'react';

export default {
  // "linksaf": turn right — the mirror of "linksaf": the crossroads of "rechtdoor", the blue
  // arrow goes up the road and turns right into the cross road ("rechts" is the bare arrow).
  // On the intro card the arrow goes straight on, then turns.
  'w.rechtsaf': rechtsKruis,
} as Record<string, () => JSX.Element>;
