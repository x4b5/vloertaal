import type { JSX } from 'react';
import { verhuisdag } from '../echt/weg';


export default {
  // "de verhuisdag": the moving day — a calendar with one day ringed, and a moving van with its back
  // open, full of cardboard boxes. On the intro card the van drives in once and stops.
  'w.verhuisdag': verhuisdag,
} as Record<string, () => JSX.Element>;
