import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { Ground, PAL, SKIN, Shine } from '../kit';
import { Child } from '../child';

export default {
  // "zindelijk": potty-trained — a happy toddler (child.tsx) in a long yellow T-shirt sits on the big
  // toilet, on a sky blue child's seat, its feet on a green step; a green tick: it can use the toilet
  // by itself.
  'w.zindelijk': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={56} cy={107} rx={46} ry={4} />
      {/* The toilet from the side: cistern, foot, bowl */}
      <rect x="12" y="28" width="20" height="40" rx="4" fill={PAL.white} />
      <path d="M26 28H28Q32 28 32 32V64Q32 68 28 68H26Z" fill={PAL.paperShade} />
      <path d="M24 90H46L48 106H22Z" fill={PAL.paperShade} />
      <path d="M12 70H62V76Q60 92 42 94H28Q14 92 12 78Z" fill={PAL.white} />
      <path d="M52 70H62V76Q60 90 46 93.6Q53 84 52 70Z" fill={PAL.paperShade} />
      {/* The step */}
      <rect x="58" y="88" width="30" height="19" rx="2" fill={PAL.green} />
      <rect x="78" y="88" width="10" height="19" rx="2" fill={PAL.greenShade} />
      <rect x="28" y="70.6" width="37" height="5.4" rx="2.7" fill={PAL.sky} />
      {/* The child on its own small seat, its feet on the step */}
      <Child
        x={46} y={88} s={1.6} age="toddler" sit="side" skin={SKIN.jada} hair="curls" tone="dark" expr="joy"
        top={[PAL.yellow, PAL.yellowShade]} sleeves="short" legs={[SKIN.jada[0], SKIN.jada[1]]} shoes={PAL.red}
        near={[[6.4, -18.6], [11, -16.4]]} far={[[3, -19], [9, -17]]}
      />
      <Shine d="M18 34V54" width={2.6} opacity={0.9} />
      <Tick x={98} y={32} r={14} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
