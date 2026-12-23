import type { JSX } from 'react';
import { Clock, Ground, PAL } from '../kit';
import { HardHat } from '../gear';
import { Bust } from '../bust';

export default {
  // "de rusttijd": the rest time between two shifts. Henk asleep in the bed of "slapen" (the same
  // width, so the blanket lies flat); where "slapen" has the moon, the alarm clock set for the next
  // shift, and his hard hat lies ready on the foot of the bed. A memory picture ('hook').
  'w.rusttijd': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cy={106} rx={50} ry={3.5} />
      <rect x="10" y="92" width="100" height="12" rx="4" fill={PAL.wood} />
      <rect x="14" y="74" width="44" height="22" rx="11" fill={PAL.paperShade} />
      <rect x="14" y="72" width="44" height="20" rx="10" fill={PAL.white} />
      <g transform="translate(20 66) rotate(-90)">
        <Bust who="henk" x={0} y={44} scale={0.56} emotion="rest" />
      </g>
      <path d="M48 56Q48 45 58 45C72 45.6 84 57 102 60Q110 61.4 110 68V94H48Z" fill={PAL.blueLight} />
      <path d="M48 56Q48 45 58 45H62V94H48Z" fill={PAL.ice} />
      <path d="M88 56.6L102 60Q110 61.4 110 68V94H88Z" fill={PAL.blue} opacity=".35" />
      <HardHat x={92} y={58.6} s={0.3} worn />
      <Clock cx={96} cy={21} r={11} hour={6} minute={0} rim={PAL.red} rimShade={PAL.redShade} bells />
    </g>
  ),
} as Record<string, () => JSX.Element>;
