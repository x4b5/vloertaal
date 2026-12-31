import { vacuum } from '../echt/allerlei';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { PAL } from '../kit';

export default {
  // "vacuüm": vacuum-packed (all the air is out) — a piece of red meat in clear plastic film pulled skin-
  // tight round it, flat sealed ends with crimped edges at both sides; two small arrows show
  // the film pulled in tight.
  'w.vacuum': () => (
    <g>
      {vacuum()}
      <Arrow from={[26, 14]} to={[40, 42]} color={PAL.sky} width={5} head={9} />
      <Arrow from={[94, 14]} to={[80, 42]} color={PAL.sky} width={5} head={9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
