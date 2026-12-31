import type { JSX } from 'react';
import { jas } from '../echt/textiel';

export default {
  // "de jas": the coat — a red winter coat on its own, front view (the coat of the lost boy in
  // "verdwaald"): a hood behind a stand-up collar, a zip down the front with its pull, two pockets
  // with flaps, a band at the hem and cuffs at the ends of the sleeves.
  'w.jas': jas,
} as Record<string, () => JSX.Element>;
