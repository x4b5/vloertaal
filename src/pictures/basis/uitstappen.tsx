import type { JSX } from 'react';
import { Pose } from '../poses';
import { Bus } from '../echt/voertuigen';
import { Arrow } from '../kitMeer';
import { Move, PAL } from '../kit';

export default {
  // "uitstappen": to get out (of a car, a bus or a train) — the same work van as "instappen", its side
  // door open; the worker has stepped down out of it and walks away to the right, an orange arrow points
  // out. On the intro card she comes out of the door and walks away (once: she gets out).
  'w.uitstappen': () => (
    <g>
      <Bus kleur="#e3e8ea" ramen open x={57} y={102} s={0.98} />
      <Move kind="slow" dx={-24} once>
        <Pose who="amina" x={44} y={75} s={0.68} lean={6} near={[[10, 19], [13, 40]]} far={[[4, 14], [-6, 27]]} farFoot={24} nearArm={[[2, -10], [8, 0]]} farArm={[[-16, -15], [-23, -24]]} />
      </Move>
      <Arrow from={[52, 24]} to={[106, 24]} color={PAL.orange} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
