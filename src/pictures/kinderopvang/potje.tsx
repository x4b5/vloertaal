import type { JSX } from 'react';
import { Ground, PAL, SKIN, Shade, Shine } from '../kit';
import { Child } from '../child';

export default {
  // "het potje": the potty — a toddler (child.tsx) in a long red T-shirt sits on a small sky blue potty
  // on the floor, its feet on the floor beside it: the low round bowl with its white rim and the high back
  // rest behind the child. (Not the big toilet with the child's seat: that is "zindelijk".)
  'w.potje': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={58} cy={103} rx={40} ry={4} />
      {/* The high back rest behind the child */}
      <path d="M32 86V70Q32 62 40 62H76Q84 62 84 70V86Z" fill={PAL.skyShade} />
      {/* The bowl, shaded on the right, and its white rim */}
      <Shade color={PAL.skyShade} opacity={1} at={[90, 96, 14, 20]}>
        <path d="M26 84H90L84 98Q82 103 76 103H40Q34 103 32 98Z" fill={PAL.sky} />
      </Shade>
      <ellipse cx="58" cy="84" rx="33" ry="5" fill={PAL.white} />
      <Shine d="M32 90Q34 96 38 99" width={3} opacity={0.6} />
      {/* The toddler on it: the long T-shirt over its knees, its bare feet on the floor */}
      <Child
        x={58} y={103} s={1.4} age="toddler" sit="front" skin={SKIN.bram} hair="bob" tone="brown" expr="pleased"
        top={[PAL.red, PAL.redShade]} sleeves="short" legs={[SKIN.bram[0], SKIN.bram[1]]} shoes={SKIN.bram[1]}
        near={[[9.6, -19.4], [10.8, -13.2]]} far={[[-9.6, -19.4], [-10.8, -13.2]]}
      >
        <path d="M-9.4 -13H9.4L9.8 -8.4Q9.8 -6.6 8 -6.6H-8Q-9.8 -6.6 -9.8 -8.4Z" fill={PAL.red} />
        <path d="M5.4 -13H9.4L9.8 -8.4Q9.8 -6.6 8 -6.6H5.4Z" fill={PAL.redShade} />
      </Child>
    </g>
  ),
} as Record<string, () => JSX.Element>;
