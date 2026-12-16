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
      <rect x="10" y="40" width="44" height="5" rx="1.4" fill={PAL.steel} />
      <rect x="10" y="44" width="44" height="2.6" fill={PAL.steelDark} />
      {/* The box, tipping over the edge */}
      <g transform="rotate(16 50 40)">
        <Box x={26} y={20} w={26} h={20} depth={8} />
      </g>
      <Bust who="bram" x={80} y={128} scale={0.7} expr="neutral" bold
        reach={[{ side: 'l', pose: 'side', x: 58, y: 56, rotate: -60, scale: 0.6, elbow: [48, 100] }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
