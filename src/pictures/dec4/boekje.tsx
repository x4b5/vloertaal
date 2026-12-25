import type { JSX } from 'react';
import { Cross } from '../kitMeer';
import { Ground, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "buiten je boekje gaan" (to go outside your little book): to go beyond what you may do — the meaning,
  // not the book: a yellow-and-black line on the warehouse floor marks where Bram's work ends, and he
  // steps right over it into the zone beyond, with a red cross over that side: he goes too far.
  'w.boekje': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={50} ry={4} />
      {/* The floor line: hazard stripes across the floor, in depth */}
      <path d="M50 108L62 74H70L60 108Z" fill={PAL.yellow} />
      <path d="M52.6 101L55 94H62L59.7 101ZM56.6 89L59 82H66L63.6 89Z" fill={PAL.ink} />
      {/* The zone beyond the line: not his */}
      <Cross x={92} y={30} r={14} />
      {/* Bram, one foot already over the line */}
      <Figure who="bram" x={58} y={104} s={0.9} step={1} expr="neutral" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
