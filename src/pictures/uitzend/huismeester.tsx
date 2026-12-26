import { PANNEN } from '../echt/huis';
import { WIT } from '../echt/huis';
import { Huis } from '../echt/huis';
import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "de huismeester": the housing manager (the person who looks after the house) — Bram in front of
  // the workers' house with a wrench in his raised hand: he keeps the house in order and fixes things.
  'w.huismeester': () => (
    <g strokeLinejoin="round">
      <Ground cx={84} cy={105} rx={26} ry={4} />
      <Huis x={88} y={105} s={1.02} muur={WIT} dak={PANNEN} deur={PAL.blue} />
      {/* Bram */}
      {/* The wrench in his raised hand, his fist round the handle, the end of the handle showing under
          it; his arm from the shoulder (6 December 2026) */}
      <Bust who="bram" x={46} y={122} scale={0.68} expr="pleased" bold reach={[{ side: 'l', mirror: true, pose: 'hold', x: 17, y: 66, rotate: 20, scale: 0.62, elbow: [8, 92], hold: (
        <g transform="translate(2.6 4.4) rotate(20 22 40) translate(22 48) scale(.7) translate(-22 -48)">
          <rect x="18" y="20" width="8" height="62" rx="3" fill={PAL.steel} />
          <path d="M12 14A10 10 0 0 1 32 14L28 22H16Z" fill={PAL.steel} />
          <path d="M18 8H26V16H18Z" fill={PAL.paper} />
        </g>
      ) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
