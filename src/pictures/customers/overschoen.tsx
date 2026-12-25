import { hoesschoen } from '../echt/figspul3';
import type { JSX } from 'react';

export default {
  // "de overschoen": a shoe cover — the work boot of the gear (side view, toe right) with a loose
  // light-blue plastic cover pulled over the foot and the sole, gathered by an elastic edge round
  // the ankle; the boot's collar and laces stick out above it.
  'w.overschoen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {hoesschoen()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
