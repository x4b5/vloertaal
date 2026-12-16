import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';
import { Bust } from '../bust';

export default {
  // "agressief": aggressive (angry and wanting to hurt) — a customer's fist comes up at the worker
  // Bram from the left, red anger lines over it; Bram leans back, afraid, a hand up to stop it.
  // A memory picture ('hook').
  'w.agressief': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Bust who="bram" x={82} y={124} scale={0.68} emotion="afraid" tilt={10} flip bold
        reach={[{ side: 'l', pose: 'side', x: 56, y: 88, rotate: -8, scale: 0.6, mirror: true, elbow: [62, 110] }]} />
      <Hand pose="fist" x={6} y={90} rotate={62} scale={0.98} skin={SKIN.henk} sleeve={[PAL.clay, PAL.clayShade]} arm={60} />
      <path d="M16 30L23 39L14 43L22 52" fill="none" stroke={PAL.red} strokeWidth="4.2" />
      <path d="M34 14L39 25L30 27L35 38" fill="none" stroke={PAL.red} strokeWidth="4.2" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
