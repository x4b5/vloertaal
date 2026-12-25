import { vloertape } from '../echt/figspul2';
import type { JSX } from 'react';
import { Cross } from '../kitMeer';
import { Ground } from '../kit';
import { Figure } from '../bust';

export default {
  // "buiten je boekje gaan" (to go outside your little book): to go beyond what you may do — the meaning,
  // not the book: a yellow-and-black line on the warehouse floor marks where Bram's work ends, and he
  // steps right over it into the zone beyond, with a red cross over that side: he goes too far.
  'w.boekje': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={50} ry={4} />
      {/* The floor line: hazard stripes across the floor, in depth */}
      {vloertape()}
      {/* The zone beyond the line: not his */}
      <Cross x={92} y={30} r={14} />
      {/* Bram, one foot already over the line */}
      <Figure who="bram" x={58} y={104} s={0.9} step={1} expr="neutral" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
