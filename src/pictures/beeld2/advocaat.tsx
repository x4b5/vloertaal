import { Leunmouw } from '../samen';
import type { JSX } from 'react';
import { PAL, Hand, SKIN } from '../kit';
import { Bust, StrangerBust } from '../bust';

export default {
  // "de advocaat": the lawyer — a man in a suit (the stranger: not one of the cast) at his desk with the papers,
  // beside Bram, who needs his help. A memory picture ('hook'): "de agent" and "de rechter" of the same
  // lesson are the same stranger in a uniform or a gown; here he is in his suit at his desk.
  'w.advocaat': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="bram" x={28} y={104} scale={0.68} expr="thinking" bold />
      <StrangerBust x={82} y={104} scale={0.68} />
      {/* The desk with the papers of the case; he shows Bram the place, his arm from the shoulder */}
      <rect x="2" y="92" width="116" height="18" rx="2" fill={PAL.wood} />
      <rect x="2" y="105" width="116" height="7" rx="1.500" fill={PAL.woodShade} />
      <path d="M36 92.500H72L77 104.500H30Z" fill={PAL.paperShade} transform="translate(0 1.200)" />
      <path d="M36 92.500H72L77 104.500H30Z" fill={PAL.white} />
      <path d="M40 95.500H56M38.500 98.500H60M37 101.500H50" stroke={PAL.line} strokeWidth="1.500" />
      <Leunmouw c={[PAL.slate, PAL.slateDark]} d="M101 80C109 79.600 115 84.400 116.400 91.400C117.400 98 113.400 102.400 107 102.600C101 102.800 95 102 90 101.400L89.600 92.400C93.600 92.800 98 93 101.600 92Z" plooi="M101.600 92Q106 92.200 109.200 90M103 95Q108 95.800 111.600 93" />
      <Hand pose="press" x={90.500} y={96.500} rotate={-88} scale={0.5} skin={SKIN.bram} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
