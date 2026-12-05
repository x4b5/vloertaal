import type { JSX } from 'react';
import { ExclaimMark, Ground, PAL } from '../kit';
import { Figure } from '../bust';
import { Forklift } from '../gear';

export default {
  // "het bijna-ongeluk": the near-accident — a forklift (forks to the left) has braked hard just in
  // front of Amina: black skid marks on the floor behind its wheels, short brake lines at the wheels.
  // She leans back with both hands up, startled; a red exclamation mark over the small gap between her
  // hands and the forks: nobody is hit.
  'w.bijnaongeluk': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={70} cy={104.6} rx={34} ry={3.8} />
      <Ground cx={20} cy={104.6} rx={12} ry={3} />
      {/* Skid marks on the floor behind both wheels */}
      <path d="M72 105.4H90M88 105.4H108" stroke={PAL.ink} strokeWidth="3" opacity=".55" />
      <g transform="translate(29 33.3) scale(0.68)">
        <Forklift load={false} />
      </g>
      {/* Brake lines: short strokes behind the back wheel */}
      <path d="M103 93.6H110M104.6 99H110" stroke={PAL.line} strokeWidth="2.6" />
      {/* Amina, leaning back from the forks, hands up */}
      <g transform="rotate(-6 18 104)">
        <Figure who="amina" x={18} y={104} s={0.78} step={0.3} expr="disappointed" near={[[17, -60], [22, -76]]} far={[[8, -62], [14, -79]]} />
      </g>
      {/* Almost! */}
      <ExclaimMark x={34} y={34} size={22} color={PAL.red} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
