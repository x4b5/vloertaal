import type { JSX } from 'react';
import { Box } from '../kit';
import { Bust } from '../bust';

export default {
  // "de koerier": the courier — Amina brings a parcel: she holds a taped box with a shipping label in
  // both hands in front of her.
  'w.koerier': () => (
    <g strokeLinejoin="round" transform="translate(0 5)">
      {/* The box in her hands: her flat hands on its two sides, palms in, the thumbs over its front
          (pose "side"), her arms from the shoulders (6 December 2026) */}
      <Bust who="amina" x={58} y={116} scale={0.76} expr="pleased" bold reach={[
        { side: 'l', pose: 'side', x: 29, y: 115, rotate: 4, scale: 0.64, elbow: [24, 132], hold: <Box x={30} y={86} w={46} h={26} depth={14} label /> },
        { side: 'r', pose: 'side', x: 90, y: 113, rotate: -4, scale: 0.64, mirror: true, elbow: [96, 130] },
      ]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
