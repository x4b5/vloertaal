import type { JSX } from 'react';
import { Ground, PAL, SKIN, Shade, Shine } from '../kit';
import { Child } from '../child';

export default {
  // "het potje": the potty — a toddler (child.tsx) in a long red T-shirt sits on a small sky blue potty
  // on the floor, its feet on the floor beside it: the low round bowl with its white rim and the high back
  // rest behind the child. (Not the big toilet with the child's seat: that is "zindelijk".)
  'w.potje': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={58} cy={105} rx={42} ry={4} />
      {/* The potty from the side: the high back, the bowl */}
      <path d="M24 66Q24 60 30 60Q35 60 36 65L40 86H28Z" fill={PAL.skyShade} />
      {/* The toddler on it: the long T-shirt over its bare thighs, its feet on the floor */}
      <Child
        x={50} y={105} s={1.72} age="toddler" sit="side" skin={SKIN.bram} hair="bob" tone="brown" expr="pleased"
        top={[PAL.red, PAL.redShade]} sleeves="short" legs={[SKIN.bram[0], SKIN.bram[1]]} shoes={PAL.white}
        near={[[8.4, -17.6], [12, -14]]} far={[[4, -18], [10, -15]]}
      >
        <path d="M-8.8 -16.4H5Q9 -16 9.4 -12.6L9 -9.4Q-1 -7.6 -8.8 -8.6Z" fill={PAL.red} />
        <path d="M-8.8 -10.6Q0 -9.6 9.2 -11.4L9 -9.4Q-1 -7.6 -8.8 -8.6Z" fill={PAL.redShade} />
      </Child>
      <Shade color={PAL.skyShade} opacity={1} at={[70, 98, 10, 16]}>
        <path d="M26 86H62L60 101Q59.6 105 55 105H34Q29.6 105 28.8 101Z" fill={PAL.sky} />
      </Shade>
      <rect x="23" y="83.6" width="42" height="5" rx="2.5" fill={PAL.white} />
      <Shine d="M33 92Q34 98 36 101" width={3} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
