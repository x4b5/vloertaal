import type { JSX } from 'react';
import { Move, PAL, SKIN, Shade, Shine } from '../kit';

const SK = SKIN.henk;

export default {
  // "de oogdouche": the eye wash (style B, 2 December 2026) — the station on the wall: a green bowl with
  // two nozzles, whose two jets of water rise from below into an open eye. Water going UP into the eye
  // is what tells it from eye drops (a bottle dripping from above, as this picture was until then).
  // On the intro card the water keeps rising along the jets (three rounds).
  'w.oogdouche': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The eye, in a patch of skin, with its brow */}
      <Shade color={SK[1]} opacity={0.8} at={[100, 34, 20, 30]}>
        <ellipse cx="60" cy="36" rx="42" ry="24" fill={SK[0]} />
      </Shade>
      <path d="M30 20Q60 6 90 20" stroke={PAL.brown} strokeWidth="5.5" fill="none" />
      <path d="M32 38Q60 18 88 38Q60 56 32 38Z" fill={PAL.white} />
      <circle cx="60" cy="38" r="10" fill="#7a4a2a" />
      <circle cx="60" cy="38" r="5" fill={PAL.ink} />
      <circle cx="56.5" cy="34.5" r="2.4" fill={PAL.white} />
      <path d="M32 38Q60 18 88 38" stroke={PAL.ink} strokeWidth="2.4" fill="none" />
      {/* The pipe from the wall, and the bowl */}
      <rect x="55" y="96" width="10" height="14" rx="1" fill={PAL.steelDark} />
      <Shade color={PAL.greenShade} opacity={1} at={[98, 88, 14, 16]}>
        <path d="M22 80H98L92 92Q90 98 84 98H36Q30 98 28 92Z" fill={PAL.green} />
      </Shade>
      <rect x="20" y="77" width="80" height="6" rx="1.5" fill={PAL.greenShade} />
      {/* The two nozzles */}
      <rect x="44" y="69" width="8" height="9" rx="1" fill={PAL.steel} />
      <rect x="68" y="69" width="8" height="9" rx="1" fill={PAL.steel} />
      {/* The two jets, up into the eye */}
      <path d="M48 68Q46 58 54 46M72 68Q74 58 66 46" fill="none" stroke={PAL.ice} strokeWidth="4.6" opacity=".95" />
      <path d="M48 68Q46 58 54 46M72 68Q74 58 66 46" fill="none" stroke={PAL.sky} strokeWidth="1.6" opacity=".7" />
      {/* Where the jets meet the eye: a little spray */}
      <path d="M50 44L47 40M70 44L73 40M56 44V40" stroke={PAL.sky} strokeWidth="2" opacity=".8" />
      <Move kind="from" dy={20}>
        <circle cx="47.6" cy="58" r="2.4" fill={PAL.white} />
        <circle cx="72.4" cy="58" r="2.4" fill={PAL.white} />
      </Move>
      <Shine d="M30 84H46" width={2.6} opacity={0.55} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
