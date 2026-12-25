import { liftdeur, liftkooi } from '../echt/slotronde2';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de lift": the lift — two steel doors in a steel frame, slid open on a lit cabin, a lit up arrow
  // over the doors and the panel with an up and a down button beside them.
  // On the intro card the doors slide open from the middle. Once and slowly (the doors open once).
  'w.lift': () => (
    <g strokeLinejoin="round">
      {liftkooi()}
      {/* The doors, slid open to the sides */}
      <Move kind="from" dx={20} once>
        {liftdeur()}
      </Move>
      <Move kind="from" dx={-20} once>
        <g transform="translate(105 0) scale(-1 1)">{liftdeur()}</g>
      </Move>
      {/* The button panel */}
    </g>
  ),
} as Record<string, () => JSX.Element>;
