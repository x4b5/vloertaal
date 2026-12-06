import type { JSX } from 'react';
import { Move, PAL, Shade, Shine } from '../kit';
import { Bust } from '../bust';

export default {
  // "de oogdouche": the eye wash — Bram bends over the green eye wash bowl on the wall, holding its rim, and
  // the two jets of water rise from the nozzles into his eyes. Water going UP into the eyes is what tells it
  // from eye drops.
  // On the intro card the water keeps rising along the jets (three rounds).
  'w.oogdouche': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* Bram, his face close over the bowl */}
      <Bust who="bram" x={60} y={142} scale={1} expr="neutral" squint />
      {/* The bowl in front of his chin */}
      <Shade color={PAL.greenShade} opacity={1} at={[100, 108, 14, 10]}>
        <path d="M18 100H102L96 110Q94 116 88 116H32Q26 116 24 110Z" fill={PAL.green} />
      </Shade>
      <rect x="16" y="97" width="88" height="6" rx="1.5" fill={PAL.greenShade} />
      {/* The two nozzles and the jets straight up into his eyes, with a little spray */}
      <rect x="43" y="89" width="8" height="9" rx="1" fill={PAL.steel} />
      <rect x="69" y="89" width="8" height="9" rx="1" fill={PAL.steel} />
      <path d="M47 88Q45 80 48 74M73 88Q75 80 72 74" fill="none" stroke={PAL.ice} strokeWidth="4.6" opacity=".95" />
      <path d="M47 88Q45 80 48 74M73 88Q75 80 72 74" fill="none" stroke={PAL.sky} strokeWidth="1.6" opacity=".8" />
      <path d="M43 72L39 69M48 69V65M77 72L81 69M72 69V65" stroke={PAL.sky} strokeWidth="2" />
      <Move kind="from" dy={12}>
        <circle cx="45.6" cy="81" r="2" fill={PAL.white} />
        <circle cx="74.4" cy="81" r="2" fill={PAL.white} />
      </Move>
      <Shine d="M26 106H42" width={2.6} opacity={0.55} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
