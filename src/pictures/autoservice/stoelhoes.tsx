import { zetel, zetelhoes } from '../echt/laatste';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Move, PAL } from '../kit';

export default {
  // "de stoelhoes": the seat cover — a dark car seat seen from the side (headrest, backrest, cushion on
  // its rail), with a light-blue plastic cover pulled down over the headrest and the backrest, halfway:
  // its hem sits across the backrest, and an arrow beside it points down the way it goes on.
  // On the intro card: the cover slides down over the seat, once and slowly (it is put on: it happens once).
  'w.stoelhoes': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {zetel()}
      {/* The cover (slides down on the intro card) */}
      <Move kind="from" dx={4} dy={-24} once>
        {zetelhoes()}
      </Move>
      <Arrow from={[58, 18]} to={[58, 54]} color={PAL.sky} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
