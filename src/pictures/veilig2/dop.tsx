import { dopfles, draaidop } from '../echt/vijfentwintigste';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Move, PAL } from '../kit';

export default {
  // "de dop": the cap — a white product bottle with a blue label band, and its big red screw cap with
  // ridges going onto the neck; a curved arrow round the cap shows it is screwed on.
  // Once and slowly: the cap comes down onto the neck (it happens once), then the arrow shows.
  'w.dop': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {dopfles()}
      <Move kind="from" dy={-26} once>
        {draaidop()}
      </Move>
      <Move kind="show">
        <CurveArrow from={[32, 32]} to={[90, 32]} bend={14} color={PAL.sky} width={5} head={11} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
