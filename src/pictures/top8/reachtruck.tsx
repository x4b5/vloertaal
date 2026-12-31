import { reachVork } from '../echt/magazijnwagens';
import { reachVoor } from '../echt/magazijnwagens';
import { reachAchter } from '../echt/magazijnwagens';
import type { JSX } from 'react';
import { Pose } from '../poses';
import { PAL } from '../kit';
import { Langs } from '../film';

export default {
  // "de reachtruck": the reach truck (a forklift for very high racks; its forks reach forward) — a blue
  // reach truck seen from the side: Bram sits sideways in the cab under its guard, two support legs run
  // forward along the floor, and high up on the tall steel mast the forks are pushed forward under a
  // pallet with a box. On the intro card the forks with the pallet reach forward from the mast (once: a
  // load is put away).
  'w.reachtruck': () => (
    <g>
      {reachAchter()}
      <Pose who="bram" x={26} y={83} s={0.62} expr="pleased" thighFront near={[[20, 2], [21, 20]]} far={[[19, 2], [20, 20]]}
        nearArm={[[9, -13], [23, -14]]} farArm={[[9, -13], [24, -15]]}>
        {/* The lever in his hand */}
        <path d="M29 4L23.400 -19" stroke={PAL.slate} strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="23" cy="-20.500" r="2.8" fill={PAL.slateDark} />
      </Pose>
      {reachVoor()}
      {/* First up along the mast, then the forks reach forward with the pallet */}
      <Langs ms={3600} weg={[[0, -13, 40], [0.08, -13, 40], [0.62, -13, 0], [0.7, -13, 0]]}>{reachVork()}</Langs>
    </g>
  ),
} as Record<string, () => JSX.Element>;
