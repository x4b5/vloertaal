import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { PAL, Shine } from '../kit';

export default {
  // "gestuurd": sent — a closed envelope flying off to the top right, speed lines behind
  // it, and a tick badge: it has gone (not "versturen", where it leaves a laptop).
  'w.gestuurd': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Speed lines behind it, along the way it flies */}
      <path d="M14 78L36 64M20 94L46 77M34 104L52 92" stroke={PAL.line} strokeWidth="3.4" />
      {/* The envelope, tilted up */}
      <g transform="rotate(-18 72 50)">
        <rect x="44" y="32" width="58" height="40" rx="2" fill={PAL.paperShade} transform="translate(2 4)" />
        <rect x="44" y="32" width="58" height="40" rx="2" fill={PAL.white} />
        <path d="M46 70L66 54M100 70L80 54" stroke={PAL.paperShade} strokeWidth="2.4" />
        <path d="M45 34L70 55Q73 57.4 76 55L101 34" fill="none" stroke={PAL.line} strokeWidth="2.8" />
        <Shine d="M48 40V46" width={2.4} opacity={0.9} color={PAL.white} />
      </g>
      {/* Sent */}
      <Tick x={86} y={88} r={17} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
