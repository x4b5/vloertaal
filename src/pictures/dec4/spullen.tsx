import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';
import { Glove } from '../gear';

export default {
  // "de spullen": your things — a backpack standing on the floor (a top handle, a front pocket with
  // its zip, the strap at the side), with a mug on its left and a pair of work gloves on its right.
  'w.spullen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={52} ry={4} />
      {/* The strap at the side, behind the bag */}
      <path d="M33 40Q22 62 30 96" fill="none" stroke={PAL.navy} strokeWidth="5" />
      {/* The top handle */}
      <path d="M50 26V20Q50 16 54 16H62Q66 16 66 20V26" fill="none" stroke={PAL.navyShade} strokeWidth="3.4" />
      {/* The bag: rounded at the top, a flat bottom; its shade side */}
      <path d="M32 44Q32 24 58 24Q84 24 84 44V98Q84 102 80 102H36Q32 102 32 98Z" fill={PAL.blue} />
      <path d="M72 26.6Q84 31 84 44V98Q84 102 80 102H74Q76 70 72 26.6Z" fill={PAL.blueShade} />
      {/* The zip round the top of the main part */}
      <path d="M36.4 50Q37 30 58 29Q79 30 79.6 50" fill="none" stroke={PAL.blueShade} strokeWidth="1.6" />
      {/* The front pocket with its zip and pull */}
      <path d="M38 66Q38 62 42 62H74Q78 62 78 66V96Q78 99 75 99H41Q38 99 38 96Z" fill={PAL.blueShade} />
      <path d="M41 67H75" stroke={PAL.navy} strokeWidth="1.6" />
      <rect x="64" y="66" width="4" height="8" rx="1" fill={PAL.steel} />
      <Shine d="M38 42Q40 32 50 28" color={PAL.blueLight} width={3} opacity={0.8} />
      {/* The mug */}
      <path d="M12 86Q7 86 7 91.5Q7 97 12 97" fill="none" stroke={PAL.paperShade} strokeWidth="3" />
      <path d="M12 80H28V101Q28 104 25 104H15Q12 104 12 101Z" fill={PAL.white} />
      <path d="M23 80H28V101Q28 104 25 104H23Z" fill={PAL.paperShade} />
      <ellipse cx="20" cy="80" rx="8" ry="2.2" fill={PAL.brown} />
      <path d="M14.6 84V96" stroke={PAL.mist} strokeWidth="1.6" />
      {/* The work gloves, one leaning on the other */}
      <Glove x={99} y={103} s={0.46} rotate={12} side="palm" mirror />
      <Glove x={93} y={104} s={0.46} rotate={-6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
