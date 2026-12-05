import type { JSX } from 'react';
import { Ground, PAL, QuestionMark } from '../kit';
import { LostBoy } from '../child';

export default {
  // "verdwaald": lost, a lost child — the boy in the red coat and blue cap stands all alone, his
  // eyes turned to the side as he looks round for his parents, a sad mouth and a tear, and a big
  // question mark over him.
  'w.verdwaald': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={50} cy={104} rx={26} ry={3.6} />
      <LostBoy x={50} y={104} s={1.42} sad look={[-1, 0]} />
      {/* A tear on his cheek */}
      <path d="M45.9 33.4Q47.6 36 47.6 37.1A1.7 1.7 0 0 1 44.2 37.1Q44.2 36 45.9 33.4Z" fill={PAL.ice} />
      <QuestionMark x={90} y={30} size={36} color={PAL.sky} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
