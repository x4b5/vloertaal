import { postwagen } from '../echt/tweeentwintigste';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de postkar": the post trolley — a blue trolley on four wheels with a push handle on the right: a
  // deep tray on top full of envelopes standing up, a parcel on the bottom shelf.
  // On the intro card: the trolley rolls in from the right, handle first behind it, and stops (once, slowly).
  'w.postkar': () => (
    <g strokeLinejoin="round">
      <Move kind="slow" dx={40} once>
      {postwagen()}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
