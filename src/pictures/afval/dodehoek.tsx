import type { JSX } from 'react';
import { Figure } from '../bust';
import { Vuilnisauto } from '../echt/voertuigen';
import { PAL } from '../kit';

export default {
  // "de dode hoek": the blind spot — the cab of a bin lorry from the side (facing left). Right next to it, low,
  // a red zone on the ground where a small person stands; the driver's line of sight (dashed) goes from his
  // window over the person's head, and a red cross on it: he cannot see them there.
  'w.dodehoek': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Vuilnisauto x={41} y={98} s={0.68} />
      {/* The zone beside and in front of the cab that the driver does not see */}
      <path d="M72 92L112 74L118 106L64 112Z" fill={PAL.red} opacity=".3" />
      {/* The driver looks over it, his line of sight above the person's head */}
      <path d="M72 52L108 60" stroke={PAL.slate} strokeWidth="3" strokeDasharray="1 7" />
      {/* Bram, small and low in the blind spot; his bright vest does not help */}
      <Figure who="bram" x={96} y={105} s={0.4} step={0.2} left expr="neutral" />
      <circle cx="104" cy="36" r="11" fill={PAL.redShade} transform="translate(0 1.4)" />
      <circle cx="104" cy="36" r="11" fill={PAL.red} />
      <path d="M100 32L108 40M108 32L100 40" stroke={PAL.white} strokeWidth="3" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
