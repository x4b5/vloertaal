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
      {/* The baby on its back: the far leg, the body, the far arm */}
      <path d={limb([80, 74], [88, 58], 9.6, 8)} fill={SKIN.bram[1]} />
      <path d={limb([88, 58], [84, 43], 7.6, 5.6)} fill={SKIN.bram[1]} />
      <path d="M44 72Q48 63 60 63H78Q86 66 86 75Q86 84 78 85H50Q43 82 44 72Z" fill={PAL.yellow} />
      <path d="M45 79Q60 82 80 79Q80 84 78 85H50Q46 83.6 45 79Z" fill={PAL.yellowShade} />
      {/* The clean nappy, white, round its bottom, with the tape */}
      <path d="M69 63.4Q80 61 87 65Q91 70 90 78Q88 86 80 86H70Q66 75 69 63.4Z" fill={PAL.white} stroke={PAL.mist} strokeWidth="1.4" />
      <path d="M84 64Q80 70 85 77" fill="none" stroke={PAL.mist} strokeWidth="1.6" />
      {/* The near leg, up, held at the ankle */}
      <path d={limb([82, 75], [92, 60], 10.4, 8.6)} fill={SKIN.bram[0]} />
      <path d={limb([92, 60], [88, 42], 8, 6)} fill={SKIN.bram[0]} />
      <path d="M84.6 43Q82 33 86 30Q91 29 92 34L92 43Z" fill={SKIN.bram[0]} />
      <path d="M86 32Q90 30 92 34" fill="none" stroke={SKIN.bram[1]} strokeWidth="1.2" />
      {/* The near arm on its belly, the head on the mat */}
      <path d={limb([50, 72], [58, 79], 8, 6.6)} fill={PAL.yellow} stroke={PAL.yellowShade} strokeWidth="1" />
      <path d={limb([58, 79], [64, 73], 5, 5.4)} fill={SKIN.bram[0]} />
      <ChildHead x={48} y={74} s={0.62} rot={-78} age="baby" hair="baby" tone="blond" skin={SKIN.bram} expr="joy" bold />
      {/* One hand of the carer round the ankles, the other closes the tape */}
      <Hand pose="grip" x={97} y={33} rotate={-108} scale={0.56} skin={SKIN.henk} sleeve={[PAL.purple, PAL.purpleShade]} arm={44} />
      <Move kind="from" dy={-14} once>
        <path d="M74 66L84 63.6L85 69.6L75 71.6Z" fill={PAL.sky} />
        <Hand pose="pinch" x={64} y={45} rotate={146} scale={0.5} skin={SKIN.henk} sleeve={[PAL.purple, PAL.purpleShade]} arm={120} mirror />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
