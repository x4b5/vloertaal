import type { JSX } from 'react';
import { BustBody } from '../bustBody';
import { PAL } from '../kit';
import { JAS, VreemdeKop } from '../leven/vreemde';

export default {
  // "de agressie": the aggression (angry, violent behaviour) — a stranger (never one of the cast), furious, raises a fist high beside
  // his head, ready to hit; red jagged anger lines burst out around him.
  'w.agressie': () => (
    <g strokeLinejoin="round">
      {/* The raised fist, the arm from the shoulder */}
      <BustBody who="henk" x={50} y={120} scale={0.78} tilt={4} trui={JAS} kop={(look) => <VreemdeKop emotion="angry" talk look={look} />}
        reach={[{ side: 'r', pose: 'fist', x: 97, y: 66, scale: 0.74, elbow: [101, 97] }]} />
      {/* Anger bursting out */}
      <path d="M12 30L20 36L14 42L24 46" fill="none" stroke={PAL.red} strokeWidth="4" strokeLinecap="round" />
      <path d="M22 14L28 22L22 26L30 32" fill="none" stroke={PAL.red} strokeWidth="4" strokeLinecap="round" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
