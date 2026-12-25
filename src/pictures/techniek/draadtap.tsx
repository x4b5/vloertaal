import { tapBlok, tapStaal } from '../echt/werktuig';
import { type JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Move, PAL } from '../kit';

export default {
  // "de draadtap": the tap and tap wrench — a steel block, a short threaded tap going down into a hole
  // in its top, held in a dark two-handled tap wrench, a blue curved arrow over it for turning.
  'w.draadtap': () => (
    <g>
      {tapBlok()}
      <Move kind="from" dy={-20}>{tapStaal()}</Move>
      {/* Turning */}
      <CurveArrow from={[30, 26]} to={[86, 12]} bend={12} color={PAL.sky} width={5} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
