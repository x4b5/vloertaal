import { ladderTrede } from '../echt/buiten';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { PAL } from '../kit';

export default {
  // "de trede": the step (of a ladder) — the lower part of a ladder seen from the front, up close:
  // two orange rails on rubber feet and flat, ribbed steps; one step is yellow and a blue arrow
  // points at it.
  'w.trede': () => (
    <g>
      {ladderTrede()}
      {/* This one */}
      <Arrow from={[26, 51]} to={[48, 51]} color={PAL.sky} width={6} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
