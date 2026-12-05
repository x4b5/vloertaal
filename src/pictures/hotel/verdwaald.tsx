import type { JSX } from 'react';
import { Ground, PAL, QuestionMark } from '../kit';
import { LostBoy } from '../child';

export default {
  // "verdwaald": lost, a lost child — the boy in the red coat and blue cap stands all alone, his
  // eyes turned to the side as he looks round for his parents, a sad mouth and a tear, and a big
  // question mark over him.
  'w.verdwaald': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={50} cy={104} rx={24} ry={3.6} />
      <LostBoy x={50} y={104} s={1.3} sad look={[-1, 0]} />
      {/* A tear on his cheek */}
      <path d="M46.2 39.4Q47.8 41.8 47.8 42.8A1.6 1.6 0 0 1 44.6 42.8Q44.6 41.8 46.2 39.4Z" fill={PAL.ice} />
      <QuestionMark x={90} y={30} size={36} color={PAL.sky} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
