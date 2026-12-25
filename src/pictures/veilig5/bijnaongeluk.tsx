import type { JSX } from 'react';
import { Arrow, ExclaimMark } from '../kitMeer';
import { Ground, PAL } from '../kit';
import { Figure } from '../bust';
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
      <path d="M78 106H96M98 106H118" stroke={PAL.ink} strokeWidth="3" opacity=".55" />
      <g transform="translate(30 23) scale(0.82)">
        <Forklift load={false} />
      </g>
      {/* Its drive, stopping dead */}
      <Arrow from={[112, 14]} to={[60, 14]} color={PAL.sky} width={7} head={12} />
      <path d="M54 4V24" stroke={PAL.red} strokeWidth="4" />
      {/* Amina, leaning back from the forks, hands up */}
      <g transform="rotate(-7 22 104)">
        <Figure who="amina" x={22} y={104} s={0.9} step={0.3} expr="disappointed" near={[[12, -54], [23, -66]]} far={[[13, -60], [22, -75]]} />
      </g>
      <ExclaimMark x={47} y={44} size={18} color={PAL.red} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
