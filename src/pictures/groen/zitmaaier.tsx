import { maaierAchter, maaierStuur, maaierVoor } from '../echt/magazijnwagens';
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
        <Pose who="bram" x={35.8} y={64.3} s={0.98} lean={4} expr="pleased" gaze={[1, -0.2]} thighFront
          near={[[13.1, -7.4], [17.1, 18.1]]} far={[[19.2, -9.9], [23.9, 14.6]]}
          nearArm={[[6.9, -8.9], [17.6, -11.1]]} farArm={[[15.0, -14.1], [26.3, -17.4]]}
          nearFoot={8} farFoot={8}
        >
          <g transform="scale(1.0204) translate(-35.8 -64.3)">{maaierStuur()}</g>
        </Pose>
        {maaierVoor()}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
