import { straatbord } from '../echt/negenentwintigste';
import type { JSX } from 'react';

export default {
  // "de straatnaam": the street name — a blue street sign with a white rim on a grey pole at the
  // corner of the pavement; the name is drawn as white word blocks (no letters).
  'w.straatnaam': () => (
    <g strokeLinejoin="round">
      {straatbord()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
