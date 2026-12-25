import { maaierVoor } from '../echt/magazijnwagens';
import { maaierAchter } from '../echt/magazijnwagens';
import type { JSX } from 'react';
import { Move } from '../kit';
import { Pose } from '../poses';

export default {
  // "de zitmaaier": the ride-on mower — a small green tractor-like mower from the side (facing right),
  // Bram sitting on its yellow seat with his hands on the steering wheel and his feet on the footboard,
  // the grey cutting deck under its belly, a big wheel at the back and a small one at the front.
  // On the intro card the mower drives in from the left and stops: once, slowly (a vehicle drives, 23 November 2026).
  'w.zitmaaier': () => (
    <g>
      <Move kind="slow" dx={-30} dy={-6} once>
        {maaierAchter()}
        <Pose who="bram" x={28} y={75} s={0.8} lean={8} expr="pleased" gaze={[1, -0.2]} thighFront
          near={[[21, -1.4], [27, 17.4]]} far={[[19, -1], [24.6, 17.6]]}
          nearArm={[[20, -14], [32, -17]]} farArm={[[17, -18], [30, -19]]}
          nearFoot={-6} farFoot={-6}
        />
        {maaierVoor()}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
