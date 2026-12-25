import { ChildHead } from '../child';
import type { JSX } from 'react';
import { Hand, Move, PAL, SKIN, limb } from '../kit';

export default {
  // "verschonen": to change (a nappy) — round 8, 5 December 2026: seen from the side, a baby lies on
  // its back on a padded green changing mat, head on the left, legs up a little; a hand brings a
  // clean white nappy down to it, a sparkle on it. Before, only the mat and the nappies: the
  // perspective was strange and nobody was being changed.
  // On the intro card the hand brings the clean nappy down (once: one change).
  'w.verschonen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The changing mat from the side: padded, with raised ends */}
      <path d="M4 86Q4 76 12 76Q18 76 18 84H102Q102 76 108 76Q116 76 116 86V96Q116 100 112 100H8Q4 100 4 96Z" fill={PAL.green} />
      <path d="M4 93H116V96Q116 100 112 100H8Q4 100 4 96Z" fill={PAL.greenShade} />
      <rect x="10" y="100" width="100" height="7" rx="1.6" fill={PAL.wood} />
      {/* The far leg and foot, plump, the knee bent (25 December 2026: a baby has hardly a neck, short round legs) */}
      <path d={limb([80, 75], [92, 62], 13, 11)} fill={SKIN.bram[1]} />
      <path d={limb([92, 62], [87, 48], 10, 7.4)} fill={SKIN.bram[1]} />
      {/* The body, close under the chin */}
      <path d="M41 68Q46 60 60 60.4L78 62Q87 64 87 75Q87 84 78 85H48Q40 84 39 77Q39 71 41 68Z" fill={PAL.yellow} />
      <path d="M40 79Q58 82 80 79Q80 84 78 85H48Q42 84 40 79Z" fill={PAL.yellowShade} />
      {/* The near leg over it, and its foot */}
      <path d={limb([81, 76], [97, 64], 14, 12)} fill={SKIN.bram[0]} />
      <path d={limb([97, 64], [93, 48], 11, 8)} fill={SKIN.bram[0]} />
      <path className="pic-fine" d="M92 58.6Q95.6 60.6 100.6 58.4M89.6 50.8Q92.6 52.6 96.6 51" fill="none" stroke={SKIN.bram[1]} strokeWidth="1.2" />
      {[[86.6, 41, 0], [92.6, 40, 1]].map(([x, y, k]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M-4 8Q-5.6 2 -5 -3Q-4.6 -9.6 -1 -10Q3.6 -9.8 4.6 -5Q5 1 4.2 8Z" fill={SKIN.bram[k ? 0 : 1]} />
          {k ? <path className="pic-fine" d="M-2.8 -9Q-2 -6.4 .4 -7Q2.4 -6 3.8 -7.2" fill="none" stroke={SKIN.bram[1]} strokeWidth="1.1" /> : null}
        </g>
      ))}
      {/* The clean nappy, white, round its bottom and hips, with the tape */}
      <path d="M66 61.4Q76 59.6 84 63.6Q87.4 66.4 91.6 74Q90 82.6 85 86H68Q63.6 73 66 61.4Z" fill="#fbfcfd" stroke={PAL.line} strokeWidth="1.2" />
      <path d="M84 64Q80.6 72 86.4 85" fill="none" stroke={PAL.line} strokeWidth="1.4" />
      {/* The near arm, short and round, the hand on its belly */}
      <path d={limb([47, 71], [55, 79], 11, 9)} fill={PAL.yellow} stroke={PAL.yellowShade} strokeWidth="1" />
      <path d={limb([55, 79], [61, 74], 7, 7.4)} fill={SKIN.bram[0]} />
      <ChildHead x={43.6} y={73} s={0.6} rot={-78} age="baby" hair="baby" tone="blond" skin={SKIN.bram} expr="joy" bold />
      <path d="M41 66Q46.6 71 43 83" fill="none" stroke={PAL.yellowShade} strokeWidth="2.6" />
      {/* One hand of the carer round the ankles, the other closes the tape */}
      <Hand pose="grip" x={102.6} y={43} rotate={-96} scale={0.6} skin={SKIN.henk} sleeve={[PAL.purple, PAL.purpleShade]} arm={44} />
      <Move kind="from" dy={-14} once>
        <path d="M70 67.4L81.4 65.4L82.4 72L71 73.4Z" fill={PAL.sky} />
        <Hand pose="pinch" x={57} y={48} rotate={140} scale={0.54} skin={SKIN.henk} sleeve={[PAL.purple, PAL.purpleShade]} arm={120} mirror />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
