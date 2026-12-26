import { bout } from '../echt/metaal';
import { wielMetSleutel } from '../echt/werkdingen';
import type { JSX } from 'react';

export default {
  // "de wielbout": the wheel bolt — a car wheel from the front: the tyre, the steel rim and on it, round the
  // hub, the five shiny wheel bolts; the cross wrench sits on the top right bolt, about to turn it.
  'w.wielbout': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(26 -2) scale(.78)">{wielMetSleutel()}</g>
      <g transform="translate(-6 58) scale(.52)">{bout()}</g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
