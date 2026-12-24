import type { JSX } from 'react';
import { trekker } from '../echt/machines';


export default {
  // "de trekker": the tractor — a green farm tractor, side view, front to the left: the big rear
  // wheel under the cab and the small front wheel, both with lugs and yellow rims, the long engine
  // hood with its grille, the exhaust pipe, the cab with its windows and roof.
  'w.trekker': trekker,
} as Record<string, () => JSX.Element>;
