import type { JSX } from 'react';
import { Hand, PAL, SKIN, Shine } from '../kit';

export default {
  // "de snee": the cut (style B, 2 December 2026) — a hand with the index finger up, a short straight red
  // cut across that finger in a pink rim, one small drop of blood, and the yellow box-cutter that did it
  // lying at the bottom right. A real hand from the kit, no longer one big sausage of a finger.
  'w.snee': () => (
    <g>
      {/* The box-cutter, lying on a slant */}
      <g transform="translate(27 14) scale(.8) rotate(-28 86 92)">
        <path d="M98 84H108L118 96H98Z" fill={PAL.mist} />
        <path d="M98 84H108L111 88H98Z" fill={PAL.white} />
        <path d="M104 84L108 96M110 87L112 96" stroke={PAL.steel} strokeWidth="1.3" />
        <rect x="58" y="84" width="44" height="13" rx="2" fill={PAL.yellow} />
        <rect x="58" y="91" width="44" height="6" rx="1.5" fill={PAL.yellowShade} />
        <rect x="66" y="82" width="9" height="4" rx="1" fill={PAL.slate} />
        <Shine d="M63 87H90" color={PAL.yellowShine} width={2.4} opacity={0.8} />
      </g>
      {/* The hand, index finger up */}
      {/* 5 December 2026: a little smaller, with the sleeve, so it reads as a hand and not a block */}
      <Hand pose="point" x={50} y={108} scale={1.56} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} />
      {/* The cut across the index finger: a pink rim and a thin red line (drawn for the hand at
          (50, 114) and scale 2, moved with it) */}
      <g transform="translate(50 108) scale(0.78) translate(-50 -114)">
        <path d="M27 45.2L43 39.2" stroke={PAL.redLight} strokeWidth="5.4" strokeLinecap="round" />
        <path d="M28.5 44.6L41.5 39.8" stroke={PAL.redShade} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M36 43Q39.4 47.6 39.4 50A3.4 3.4 0 0 1 32.6 50Q32.6 47.6 36 43Z" fill={PAL.red} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
