import { huisDeksel, huisOpen } from '../echt/werktuig';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Move, PAL } from '../kit';

export default {
  // "demonteren": to take apart — a steel machine housing with its cover lifted off and away, so you see
  // the dark inside with a yellow gear; its four bolts lie loose beside it, a curved arrow shows the
  // cover going off.
  // On the intro card the cover comes up off the housing. Once and slowly (it is taken apart once).
  'w.demonteren': () => (
    <g strokeLinejoin="round">
      {huisOpen()}
      {/* The cover, lifted off and up to the right */}
      <Move kind="from" dx={-26} dy={30} once>
        {huisDeksel()}
      </Move>
      <CurveArrow from={[24, 46]} to={[36, 20]} bend={-10} color={PAL.sky} width={6} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
