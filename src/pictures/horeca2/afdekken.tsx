import { saladebak, saladedeksel } from '../echt/fabriek';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Move, PAL } from '../kit';

export default {
  // "afdekken": to cover (with a lid or foil) — a steel kitchen tray of green salad; a clear plastic lid comes
  // down and covers it (the salad shows through), a blue arrow down beside it.
  // On the intro card the lid comes down onto the tray, once (it is covered once).
  'w.afdekken': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {saladebak()}
      <Move kind="from" dy={-30} once>{saladedeksel()}</Move>
      <Arrow from={[110, 14]} to={[110, 46]} color={PAL.sky} width={6} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
