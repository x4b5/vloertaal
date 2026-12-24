import type { JSX } from 'react';
import { kieplift } from '../echt/achterkant';


export default {
  // "de kieplift": the bin lift — the back of a bin lorry: the green body, the dark hopper and on its back the
  // steel lift. Its arm holds a green wheelie bin upside down over the hopper; the rubbish falls out of it.
  // On the intro card the lift swings the bin up from the ground and over (one turn), then the rubbish falls.
  // Once and slowly: the machine lifts a load (as krik and tillift).
  'w.kieplift': kieplift,
} as Record<string, () => JSX.Element>;
