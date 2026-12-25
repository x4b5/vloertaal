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
      {/* The low potty from the side: the back, the bowl, the rim */}
      <path d="M27 70Q27 64 32.6 64Q38 64 38.6 70L41 92H29Z" fill={PAL.skyShade} />
      <Shade color={PAL.skyShade} opacity={1} at={[64, 100, 8, 14]}>
        <path d="M29 90H60L58 102Q57.6 105 54 105H35Q31.4 105 31 102Z" fill={PAL.sky} />
      </Shade>
      <rect x="27" y="87.6" width="35" height="4.8" rx="2.4" fill={PAL.white} />
      {/* The toddler sits on the rim: the bare thighs forward, the feet on the floor */}
      <Child
        x={49} y={105} s={1.72} age="toddler" sit="side" skin={SKIN.bram} hair="bob" tone="brown" expr="pleased"
        top={[PAL.red, PAL.redShade]} sleeves="short" legs={[SKIN.bram[0], SKIN.bram[1]]} shoes={PAL.white}
        near={[[4.6, -17.6], [9.6, -13.6]]} far={[[3, -19], [9.600, -14.200]]}
      />
      <Shine d="M36 95L37 101" width={2.6} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
