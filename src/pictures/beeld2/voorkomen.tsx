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
      {/* A pallet rack: the upright at the left, the orange beam, the shelf on it */}
      <path d="M5 12H13V116H5Z" fill={PAL.blue} />
      {[20, 30, 40, 58, 68, 78, 88, 98, 108].map((y) => <ellipse key={y} cx="9" cy={y} rx="1.3" ry="2" fill={PAL.navy} />)}
      <path d="M5 41H50L46 46H5Z" fill={PAL.steel} />
      <path d="M5 46H46V52H5Z" fill={PAL.orange} />
      <path d="M5 50.4H46V52H5Z" fill={PAL.orangeShade} />
      {/* The box, tipping over the edge */}
      <g transform="translate(0 2.5) rotate(14 44 41)">
        <Box x={24} y={18} w={28} h={22} depth={8} />
      </g>
      <Bust who="bram" x={80} y={128} scale={0.7} expr="neutral" bold
        reach={[{ side: 'l', pose: 'side', x: 65, y: 53, rotate: -44, scale: 0.6, elbow: [50, 96] }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
