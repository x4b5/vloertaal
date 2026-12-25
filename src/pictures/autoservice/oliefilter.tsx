import { oliefilter } from '../echt/kratten';
import type { JSX } from 'react';

export default {
  // "het oliefilter": the oil filter — an upright orange spin-on can with a blue band, seen a little from
  // above: on top the steel base plate with a ring of small oil holes, the big threaded hole in the
  // middle and the dark rubber sealing ring round its edge.
  'w.oliefilter': () => oliefilter(),
} as Record<string, () => JSX.Element>;
