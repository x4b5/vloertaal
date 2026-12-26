import type { JSX } from 'react';
import { Pose } from '../poses';
import { Bus } from '../echt/voertuigen';
import { Arrow } from '../kitMeer';
import { Move, PAL } from '../kit';

export default {
  // "instappen": to get in (a car, a bus or a train) — the work van with its side door open; a worker
  // steps up onto the step and into the van, a green arrow points in. ("uitstappen" is the same van:
  // she steps down and walks away, an orange arrow out.) On the intro card she walks to the door and
  // in (once: she gets in).
  'w.instappen': () => (
    <g>
      <Bus kleur="#e3e8ea" ramen open x={57} y={102} s={0.98} />
      {/* She comes from behind the van's door: one foot on the step, a hand at the grip, her face to the seat */}
      <Move kind="slow" dx={-24} once>
        <Pose who="amina" x={33} y={76} s={0.68} lean={14} near={[[15, 9], [13, 25]]} far={[[-3, 20], [-10, 40]]} farFoot={14} nearArm={[[14, -14], [22, -27]]} farArm={[[-6, -9], [2, 0]]} />
      </Move>
      <Arrow from={[8, 20]} to={[50, 20]} color={PAL.ok} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
