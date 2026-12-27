import { Doet } from '../doet';
import type { JSX } from 'react';
import { Bus } from '../echt/voertuigen';
import { Arrow } from '../kitMeer';
import { PAL } from '../kit';

export default {
  // "instappen": to get in (a car, a bus or a train) — the work van with its side door open; a worker
  // steps up onto the step and into the van, a green arrow points in. ("uitstappen" is the same van:
  // she steps down and walks away, an orange arrow out.) On the intro card she walks to the door and
  // in (once: she gets in).
  'w.instappen': () => (
    <g>
      <Bus kleur="#e3e8ea" ramen open x={57} y={102} s={0.98} />
      {/* She comes from behind the van's door: one foot on the step, a hand at the grip, her face to the seat */}
      <Doet ms={2900} loopt={2} deel={0.5}
        momenten={[
          // Her far foot down in front of the step, then the near one up onto it
          [0.5, { x: 18, y: 75.6, lean: 3, near: [26.2, 103], nearFoot: 0, far: [11, 102], farFoot: 18, nearArm: [[-2, -13], [6, -2]], farArm: [[6, -13], [10, -2]] }],
          [0.72, { x: 27, y: 75.4, lean: 9, near: [35, 92], nearFoot: 8, far: [22, 103.2], farFoot: 4, nearArm: [[7, -14], [16, -16]], farArm: [[2, -12], [7, -1]] }],
        ]}
        who="amina" x={33} y={76} s={0.68} lean={14} near={[[15, 9], [13, 25]]} far={[[-3, 20], [-10, 40]]} farFoot={14} nearArm={[[14, -14], [22, -27]]} farArm={[[-6, -9], [2, 0]]} />
      <Arrow from={[8, 20]} to={[50, 20]} color={PAL.ok} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
