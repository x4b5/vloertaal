import type { JSX } from 'react';
import { luchtschroever } from '../echt/apparaten';
import { schroefmachine } from '../echt/vijfde';

export default {
  // "de schroefmachine": the air screwdriver of an assembly line, straight on a screw in a steel part.
  // On the intro card the screw goes in, the machine comes down with it.
  'w.schroefmachine': () => schroefmachine(luchtschroever()),
} as Record<string, () => JSX.Element>;
