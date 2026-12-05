import type { JSX } from 'react';
import { Ground, PAL, SKIN, Shade, Shine } from '../kit';
import { Child } from '../child';

export default {
  // "de peuter": the toddler (a child of two or three) — one small child standing (the style-B child of
  // child.tsx, toddler proportions: a big head, a round belly, short arms and legs), in blue dungarees
  // over a yellow T-shirt, a red ball in its arms.
  'w.peuter': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={26} ry={4} />
      <Child
        x={58} y={105} s={1.74} age="toddler" skin={SKIN.bram} hair="short" tone="light"
        top={[PAL.yellow, PAL.yellowShade]} sleeves="short" legs={[PAL.blue, PAL.blueShade]} dungarees shoes={PAL.red}
        expr="joy"
        far={[[-10, -21.6], [-6.6, -15]]}
        near={[[10.6, -22], [7, -14.6]]}
      >
        {/* The ball in its arms */}
        <Shade color={PAL.redShade} opacity={1} at={[9.6, -14, 3.6, 10]}>
          <circle cx="1.6" cy="-17.4" r="8.4" fill={PAL.red} />
        </Shade>
        <path d="M-6.4 -19.6Q1.6 -14.2 9.6 -19.6" fill="none" stroke={PAL.white} strokeWidth="1.5" />
        <Shine d="M-3.4 -22.6Q-2 -24.6 0.6 -25" width={1.6} opacity={0.8} />
      </Child>
    </g>
  ),
} as Record<string, () => JSX.Element>;
