import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';
import { Bust } from '../bust';

export default {
  // "het heimwee": homesickness (you miss home) — Amina, sad, looks up at a thought cloud: in it a
  // house with a warm lit window, far away. Not the family under the heart of "de familie".
  // A memory picture ('hook').
  'w.heimwee': () => (
    <g strokeLinejoin="round">
      <Bust who="amina" x={42} y={128} scale={0.74} emotion="sad" tilt={6} bold />
      {/* The thought cloud: two rising circles, then the cloud */}
      <circle cx="68" cy="60" r="3.2" fill={PAL.ice} />
      <circle cx="74" cy="50" r="4.6" fill={PAL.ice} />
      <g fill="#e3f5ff">
        <circle cx="74" cy="28" r="14" />
        <circle cx="92" cy="20" r="14" />
        <circle cx="102" cy="34" r="11" />
        <rect x="66" y="22" width="44" height="22" rx="10" />
      </g>
      {/* The house: wall, roof, door, the lit window */}
      <Shade color={PAL.paperShade} opacity={1} at={[104, 34, 6, 16]}>
        <rect x="78" y="26" width="24" height="16" rx="1.5" fill={PAL.paper} />
      </Shade>
      <path d="M74 28L90 15L106 28Z" fill={PAL.clay} stroke={PAL.clay} strokeWidth="3" />
      <path d="M90 15L106 28H90Z" fill={PAL.clayShade} stroke={PAL.clayShade} strokeWidth="3" />
      <rect x="81" y="30" width="7" height="6" rx="1" fill={PAL.yellow} />
      <rect x="92" y="31" width="6" height="11" rx="1" fill={PAL.wood} />
      <Shine d="M76 25L84 18" width={2.2} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
