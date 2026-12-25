import { hogedrukspuit } from '../echt/apparaten';
import type { JSX } from 'react';

export default {
  // "de hogedrukspuit": the pressure washer — a yellow pressure washer on wheels, its black hose looping
  // up to a spray gun with a long steel lance; a hard, fanning jet of water shoots out of the nozzle.
  // On the intro card the jet shoots out of the lance (three rounds: the machine at work).
  'w.hogedrukspuit': hogedrukspuit,
} as Record<string, () => JSX.Element>;
