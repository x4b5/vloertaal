import { Pose } from '../poses';
import type { JSX } from 'react';
import { ExclaimMark } from '../kitMeer';
import { Ground, PAL } from '../kit';
import { Forklift } from '../gear';

export default {
  // "het bijna-ongeluk": the near-accident — round 8, 5 December 2026, bigger and closer: a forklift
  // (forks to the left) has braked hard right in front of Amina: black skid marks behind its wheels,
  // and over it a big arrow of its drive that stops dead at a short bar. She leans back with both
  // hands up, startled, a hand's width from the forks; a red exclamation mark: nobody is hit.
  'w.bijnaongeluk': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={78} cy={105} rx={40} ry={3.8} />
      <Ground cx={22} cy={105} rx={14} ry={3} />
      {/* Skid marks on the floor behind both wheels */}
      <path d="M84 106H98M102 106H118" stroke={PAL.ink} strokeWidth="3" opacity=".55" />
      <g transform="translate(34 35) scale(0.71)">
        <Forklift load={false} />
      </g>
      {/* Amina, leaning back from the forks, hands up */}
      <g transform="rotate(-7 22 104)">
        <Pose who="amina" x={29} y={70.500} s={0.83} lean={-10} emotion="afraid" open near={[[7, 20], [11, 40.500]]} far={[[-4, 21], [-7, 40.500]]} nearArm={[[11, -19], [21, -31]]} farArm={[[-13, -15], [-20, -27]]} />
      </g>
      <ExclaimMark x={56} y={24} size={26} color={PAL.red} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
