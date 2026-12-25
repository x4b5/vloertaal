import type { JSX } from 'react';
import { kettingzaag } from '../echt/snijden';

export default {
  // "de kettingzaag": the chain saw — an orange motor with a black bow handle over it and a loop handle
  // behind, a long steel bar with the toothed chain round it. On the intro card the chain runs.
  'w.kettingzaag': kettingzaag,
} as Record<string, () => JSX.Element>;
