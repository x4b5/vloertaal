import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { GRIP, Ground, Hand, Move, PAL, SKIN, Shine } from '../kit';

/** The shovel is drawn lying flat along y 60 (blade left, handle right), then tilted up to the right. */
const TILT = -38;
const S = 0.66;

export default {
  // "opscheppen": to scoop up — two hands in work sleeves lift a shovel full of sand out of a heap:
  // the steel blade heaped with sand comes up on the left, a few grains fall back, an arrow points up.
  // On the intro card the shovel swings up out of the heap (three rounds: the work done again and again).
  'w.opscheppen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={50} cy={105} rx={46} ry={4} />
      {/* The heap of sand, a bite taken out of its top */}
      <path d="M4 105Q8 90 18 90Q26 94 34 92Q46 84 58 90Q70 96 74 105Z" fill={PAL.card} />
      <path d="M44 88Q58 86 66 94Q72 99 74 105H52Q54 96 44 88Z" fill={PAL.cardShade} />
      <Arrow from={[20, 54]} to={[20, 16]} color={PAL.sky} width={7} head={12} />
      <Move kind="turn" turn={22} at={[92, 30]}>
        <g transform={`rotate(${TILT} 60 60)`}>
          {/* The wooden shaft and its D-handle */}
          <rect x="38" y="57.6" width="70" height="4.8" rx="1" fill={PAL.wood} />
          <path d="M106 60L115 53V67Z" fill="none" stroke={PAL.slate} strokeWidth="3.4" />
          {/* The blade seen from the side, heaped with sand */}
          <path d="M4 64L38 58V64Q24 72 6 72Z" fill={PAL.steelDark} />
          <path d="M4 64Q8 40 24 42Q36 46 38 58Z" fill={PAL.card} />
          <path d="M24 42Q36 46 38 58L30 60Q32 50 24 42Z" fill={PAL.cardShade} />
          <Shine d="M10 56Q14 48 20 46" color={PAL.cardLight} width={2.6} opacity={0.9} />
          {/* The two hands round the shaft, the sleeves running off the card */}
          <Hand pose="grip" x={64} y={60 - GRIP[1] * S} scale={S} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={123} />
          <Hand pose="grip" x={96} y={60 - GRIP[1] * S} scale={S} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={123} />
        </g>
      </Move>
      {/* Grains falling back from the blade */}
      <g fill={PAL.cardShade}>
        <circle cx="16" cy="98" r="2.2" />
        <circle cx="26" cy="94" r="1.8" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
