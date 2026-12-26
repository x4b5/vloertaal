import type { JSX } from 'react';
import { kantinemok, kantinestoel, kantinetafel } from '../echt/zesentwintigste';
import { Pose } from '../poses';

export default {
  // "alleen": alone — Henk sits by himself at a canteen table with his coffee, looking down; the chair on
  // the other side of the table is empty.
  'w.alleen': () => (
    <g>
      {kantinestoel()}
      <g transform="translate(131 0) scale(-1 1)">{kantinestoel()}</g>
      {kantinetafel()}
      <Pose who="henk" x={34} y={69} s={1.25} lean={5} tilt={6} emotion="sad" gaze={[0.6, 1]} thighFront
        near={[[18.5, 2], [19.5, 23]]} far={[[16, 2.4], [16, 22.4]]}
        nearArm={[[8.5, -9], [19, -12.6]]} farArm={[[13, -11], [25, -13.6]]} />
      {kantinemok()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
