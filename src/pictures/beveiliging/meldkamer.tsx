import { hoofdset, meldtafel } from '../echt/tuin';
import { camerawand } from '../echt/dagding';
import type { JSX } from 'react';
import { Pose } from '../poses';

export default {
  // "de meldkamer": the control room (where people watch the cameras and take calls) — a guard (Henk)
  // from the side at a desk, a headset on, looks up at the wall of six camera screens before him; the
  // screen on his desk shows a plan with an alarm. He faces the screens: never with his back to them.
  'w.meldkamer': () => (
    <g strokeLinejoin="round">
      <g transform="translate(40 1) scale(.68)">{camerawand()}</g>
      {meldtafel()}
      <Pose who="henk" x={26} y={78} s={1.05} expr="neutral" gaze={[1, -0.4]} thighFront
        near={[[17, 0.8], [18, 22]]} far={[[15, 1.4], [15.6, 22]]}
        nearArm={[[8, -13], [25, -11]]} farArm={[[8, -14], [31, -11.4]]} />
      <g transform="translate(8.9 22.4) scale(.27 .24)">{hoofdset()}</g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
