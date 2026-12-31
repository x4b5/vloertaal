import { gang } from '../echt/gangen';
import type { JSX } from 'react';
import { QuestionMark, PAL } from '../kit';
import { LostBoy } from '../child';

export default {
  // "verdwaald": lost, a lost child — the boy in the red coat and blue cap stands all alone, his
  // eyes turned to the side as he looks round for his parents, a sad mouth and a tear, and a big
  // question mark over him.
  'w.verdwaald': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {gang()}
      <ellipse cx="60" cy="108" rx="20" ry="3" opacity=".3" />
      <g transform="translate(10 4)">
        <LostBoy x={50} y={104} s={1.1} sad look={[-1, 0]} />
        {/* A tear on his cheek */}
        <path d="M46.8 49.3Q48.1 51.3 48.1 52.2A1.3 1.3 0 0 1 45.5 52.2Q45.5 51.3 46.8 49.3Z" fill={PAL.ice} />
      </g>
      <QuestionMark x={88} y={27} size={30} color={PAL.sky} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
