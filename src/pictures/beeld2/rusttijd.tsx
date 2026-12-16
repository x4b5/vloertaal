import type { JSX } from 'react';
import { Clock, Ground, PAL, Shade } from '../kit';
import { HardHat } from '../gear';
import { Bust } from '../bust';

export default {
  // "de rusttijd": the rest time between two shifts — Henk asleep in the bed of "slapen"; on the
  // night table his hard hat lies ready, in front of the alarm clock set for the next shift.
  // A memory picture ('hook').
  'w.rusttijd': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={58} cy={106} rx={52} ry={3.5} />
      {/* The scene, a little larger than drawn: its floor stays at y 106 */}
      <g transform="translate(58 106) scale(1.08) translate(-58 -106)">
        {/* The night table */}
        <rect x="80" y="76" width="24" height="30" rx="1.6" fill={PAL.woodShade} />
        <rect x="80" y="76" width="20" height="30" rx="1.6" fill={PAL.wood} />
        <path d="M83 90H97" stroke={PAL.woodShade} strokeWidth="1.6" />
        {/* The alarm clock, and the hard hat in front of it */}
        <Clock cx={96} cy={63} r={10} hour={6} minute={0} rim={PAL.red} rimShade={PAL.redShade} bells />
        <HardHat x={87} y={76} s={0.24} worn />
        {/* The bed, as in "slapen" */}
        <rect x="12" y="92" width="66" height="12" rx="2" fill={PAL.wood} />
        <rect x="12" y="62" width="6" height="42" rx="1.6" fill={PAL.woodShade} />
        <rect x="16" y="74" width="38" height="22" rx="8" fill={PAL.paperShade} />
        <rect x="16" y="72" width="38" height="20" rx="8" fill={PAL.white} />
        <g transform="translate(22 66) rotate(-90)">
          <Bust who="henk" x={0} y={44} scale={0.54} emotion="rest" />
        </g>
        <Shade color={PAL.blue} opacity={0.35} at={[78, 70, 10, 30]}>
          <path d="M46 56Q46 46 54 46H72Q76 46 76 50V94H46Z" fill={PAL.blueLight} />
        </Shade>
        <path d="M46 56Q46 46 54 46H60V94H46Z" fill={PAL.ice} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
