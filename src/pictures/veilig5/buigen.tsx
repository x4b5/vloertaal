import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Ground } from '../kit';
import { Pose } from '../poses';
import { Doet, HANGT } from '../doet';

export default {
  // "buigen": to bend (the knees, before you lift) — Bram twice, side on: on the left standing straight
  // (before), on the right with his knees bent deep and his back still straight, his hands down by
  // his knees; a curved arrow goes from the one to the other. (Not "tillen": no box, no arrow up.)
  'w.buigen': () => (
    <g>
      <Ground cx={60} cy={105} rx={52} ry={3.5} />
      <Pose who="bram" x={26} y={64.5} s={0.98} expr="neutral"
        near={[[3, 21], [3, 40.5]]} far={[[-3, 21], [-4, 40.5]]}
      />
      <CurveArrow from={[42, 30]} to={[66, 56]} bend={14} width={5.4} head={10} />
      <Doet ms={3400} momenten={[[0, { x: 82, y: 64.500, lean: 0, ...HANGT }], [0.14, { x: 82, y: 64.500, lean: 0, ...HANGT }], [0.82, {}]]} who="bram" x={78} y={78} s={0.98} lean={14} expr="neutral" gaze={[1, 0.2]}
        near={[[18, 8], [6, 26.4]]} far={[[14, 10], [0, 26.4]]}
        nearArm={[[10, -12], [19, -2]]} farArm={[[6, -12], [14, -2]]}
      />
    </g>
  ),
} as Record<string, () => JSX.Element>;
