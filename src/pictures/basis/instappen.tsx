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
      <Move kind="slow" dx={28} once>
        <Pose who="amina" x={43} y={76} s={0.68} left lean={12} near={[[14, 9], [10, 25.500]]} far={[[5, 20], [-3, 40]]} farFoot={14} nearArm={[[15, -14], [21, -29]]} farArm={[[-6, -9], [-1, 2]]} />
      </Move>
      <Arrow from={[112, 16]} to={[66, 16]} color={PAL.ok} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
