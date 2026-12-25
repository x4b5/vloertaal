import type { JSX } from 'react';
import { Box } from '../kit';
import { Bust } from '../bust';

export default {
  // "de koerier": the courier — Amina brings a parcel: she holds a taped box with a shipping label in
  // both hands in front of her.
  'w.koerier': () => (
    <g strokeLinejoin="round" transform="translate(0 5)">
      {/* The box in her hands: her hands round its two sides, the fingertips over its front
          (pose "rand"), her arms from the shoulders (6 December 2026) */}
      <Bust who="amina" x={58} y={116} scale={0.76} expr="pleased" bold reach={[
        { side: 'l', pose: 'rand', mirror: true, x: 29.6, y: 117, rotate: 10, scale: 0.64, elbow: [24, 132], hold: <Box x={30} y={86} w={46} h={26} depth={14} label /> },
        { side: 'r', pose: 'rand', x: 85, y: 115, rotate: -10, scale: 0.64, elbow: [96, 130] },
      ]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
