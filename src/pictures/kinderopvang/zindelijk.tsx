import { toilet } from '../echt/bijplekken';
import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { Ground, PAL, SKIN } from '../kit';
import { Child } from '../child';

export default {
  // "zindelijk": potty-trained — a happy toddler (child.tsx) in a long yellow T-shirt sits on the big
  // toilet, on a sky blue child's seat, its feet on a green step; a green tick: it can use the toilet
  // by itself.
  'w.zindelijk': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={56} cy={107} rx={46} ry={4} />
      {/* The toilet from the side: cistern, foot, bowl */}
      {toilet()}
      {/* The step */}
      <rect x="58" y="88" width="30" height="19" rx="2" fill={PAL.green} />
      <rect x="78" y="88" width="10" height="19" rx="2" fill={PAL.greenShade} />
      <rect x="28" y="70.6" width="37" height="5.4" rx="2.7" fill={PAL.sky} />
      {/* The child on its own small seat, its feet on the step */}
      <Child
        x={46} y={88} s={1.6} age="toddler" sit="side" skin={SKIN.jada} hair="curls" tone="dark" expr="joy"
        top={[PAL.yellow, PAL.yellowShade]} sleeves="short" legs={[SKIN.jada[0], SKIN.jada[1]]} shoes={PAL.red}
        near={[[4.6, -17.6], [9.6, -13.6]]} far={[[3, -19], [9.600, -14.200]]}
      />
      <Tick x={98} y={32} r={14} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
