import type { JSX } from 'react';
import { Box, PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "voorkomen": to prevent (make sure it does not happen) — a box slides over the edge of the
  // shelf above Bram; his flat hand pushes it back before it can fall. (No dashed "not there" box: there
  // is no free place under the falling box, and a dashed box elsewhere on the card said nothing.) A memory picture
  // ('hook'), one family with "beschermen" and "de veiligheid" (the same Bram, the same place).
  'w.voorkomen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The shelf, high on the left */}
      <rect x="4" y="40" width="40" height="5" rx="1.4" fill={PAL.steel} />
      <rect x="4" y="44" width="40" height="2.6" fill={PAL.steelDark} />
      {/* The box, tipping over the edge */}
      <g transform="translate(-1 0) rotate(16 44 40)">
        <Box x={26} y={20} w={26} h={20} depth={8} />
      </g>
      <Bust who="bram" x={80} y={128} scale={0.7} expr="neutral" bold
        reach={[{ side: 'l', pose: 'side', x: 68, y: 55, rotate: -58, scale: 0.6, elbow: [51, 98] }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
