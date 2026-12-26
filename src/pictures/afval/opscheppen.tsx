import { schepzand, zandberg } from '../echt/dagding';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { GRIP, Hand, Move, PAL, SKIN } from '../kit';

/** The shovel is drawn lying flat along y 60 (blade left, handle right), then tilted up to the right. */
const TILT = -38;
const S = 0.66;

export default {
  // "opscheppen": to scoop up — two hands in work sleeves lift a shovel full of sand out of a heap:
  // the steel blade heaped with sand comes up on the left, a few grains fall back, an arrow points up.
  // On the intro card the shovel swings up out of the heap (three rounds: the work done again and again).
  'w.opscheppen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {zandberg()}
      <Arrow from={[20, 54]} to={[20, 16]} color={PAL.sky} width={7} head={12} />
      <Move kind="turn" turn={22} at={[92, 30]}>
        <g transform={`rotate(${TILT} 60 60)`}>
          {/* The wooden shaft and its D-handle */}
          <rect x="38" y="57.6" width="70" height="4.8" rx="1" fill={PAL.wood} />
          <path d="M106 60L115 53V67Z" fill="none" stroke={PAL.slate} strokeWidth="3.4" />
          {/* The blade seen from the side, heaped with sand */}
          <path d="M4 64L38 58V64Q24 72 6 72Z" fill={PAL.steelDark} />
          {schepzand()}
          {/* The two hands round the shaft, the sleeves running off the card */}
          <Hand pose="grip" x={64} y={60 - GRIP[1] * S} scale={S} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={123} />
          <Hand pose="grip" x={110} y={60 - GRIP[1] * S} scale={S} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={123} />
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
