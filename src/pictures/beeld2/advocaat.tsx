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
      <path d="M36 92.5H72L77 104.5H30Z" fill={PAL.paperShade} transform="translate(0 1.200)" />
      <path d="M36 92.5H72L77 104.5H30Z" fill={PAL.white} />
      <path d="M40 95.5H56M38.5 98.5H60M37 101.5H50" stroke={PAL.line} strokeWidth="1.500" />
      <Leunmouw c={[PAL.slate, PAL.slateDark]} d="M101 80C109 79.6 115 84.4 116.4 91.4C117.4 98 113.4 102.4 107 102.6C101 102.8 95 102 90 101.4L89.6 92.4C93.6 92.8 98 93 101.6 92Z" plooi="M101.6 92Q106 92.2 109.2 90M103 95Q108 95.8 111.6 93" />
      <Hand pose="press" x={90.500} y={96.500} rotate={-88} scale={0.5} skin={SKIN.bram} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
