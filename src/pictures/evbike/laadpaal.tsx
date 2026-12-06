import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';
import { Bolt } from './parts';

export default {
  // "de laadpaal": the charging point — a slim white charging post on a concrete foot, its green head
  // with a white lightning bolt, a small screen with a green light, and the charging cable plugged into
  // the socket on its front, hanging in a loop and running off to the right (to the car).
  'w.laadpaal': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={34} ry={4} />
      {/* The concrete foot */}
      <rect x="34" y="98" width="44" height="8" rx="1.6" fill={PAL.steel} />
      <rect x="34" y="98" width="44" height="3" rx="1" fill={PAL.mist} />
      {/* The post: white, its shade side, the green head */}
      <rect x="38" y="12" width="36" height="88" rx="3" fill={PAL.paper} />
      <rect x="64" y="12" width="10" height="88" rx="2" fill={PAL.paperShade} />
      <path d="M38 15Q38 12 41 12H71Q74 12 74 15V34H38Z" fill={PAL.green} />
      <path d="M64 12H71Q74 12 74 15V34H64Z" fill={PAL.greenShade} />
      <Bolt x={54} y={23} s={18} color={PAL.white} shade={PAL.paperShade} />
      {/* The screen with its green light */}
      <rect x="43" y="39" width="20" height="13" rx="1.6" fill={PAL.slateDark} />
      <rect x="46" y="43" width="9" height="5" rx="1" fill={PAL.lime} />
      {/* The socket and the plug in it */}
      <circle cx="53" cy="66" r="9" fill={PAL.steelDark} />
      <circle cx="53" cy="66" r="6.6" fill={PAL.slate} stroke={PAL.steel} strokeWidth="1.6" />
      {/* The cable: down in a loop, out to the right */}
      <path d="M58 70Q66 96 84 88Q96 82 116 86" fill="none" stroke={PAL.steel} strokeWidth="9" />
      <path d="M58 70Q66 96 84 88Q96 82 116 86" fill="none" stroke={PAL.slate} strokeWidth="6" />
      <path d="M50 62L61 68" stroke={PAL.slate} strokeWidth="9" />
      <Shine d="M42 58V92" width={2.6} color={PAL.white} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
