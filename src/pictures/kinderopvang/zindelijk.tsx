import type { JSX } from 'react';
import { Ground, PAL, SKIN, Shade, Shine, Tick } from '../kit';
import { Child } from '../child';

export default {
  // "zindelijk": potty-trained — a happy toddler (child.tsx) in a long yellow T-shirt sits on the big
  // toilet, on a sky blue child's seat, its feet on a green step; a green tick: it can use the toilet
  // by itself.
  'w.zindelijk': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={56} cy={104} rx={40} ry={4} />
      {/* The toilet: cistern and bowl */}
      <rect x="28" y="22" width="56" height="34" rx="5" fill={PAL.paper} />
      <rect x="72" y="22" width="12" height="34" rx="5" fill={PAL.paperShade} />
      <rect x="50" y="17" width="12" height="6" rx="2" fill={PAL.mist} />
      <Shade color={PAL.paperShade} opacity={1} at={[90, 80, 14, 30]}>
        <path d="M22 62Q22 56 28 56H84Q90 56 90 62Q90 80 76 88L74 100H38L36 88Q22 80 22 62Z" fill={PAL.paper} />
      </Shade>
      {/* The child's seat on the rim */}
      <ellipse cx="56" cy="60" rx="30" ry="6" fill={PAL.sky} />
      {/* The child (child.tsx), sitting on the seat: its long T-shirt over its knees, its feet on the step */}
      <Child
        x={56} y={80} s={1.44} age="toddler" sit="front" skin={SKIN.jada} hair="curls" tone="dark" expr="joy"
        top={[PAL.yellow, PAL.yellowShade]} sleeves="short" legs={[SKIN.jada[0], SKIN.jada[1]]} shoes={PAL.red}
        near={[[9.6, -19.4], [10.8, -13.2]]} far={[[-9.6, -19.4], [-10.8, -13.2]]}
      >
        {/* The long T-shirt over its knees */}
        <path d="M-9.4 -13H9.4L9.8 -8.4Q9.8 -6.6 8 -6.6H-8Q-9.8 -6.6 -9.8 -8.4Z" fill={PAL.yellow} />
        <path d="M5.4 -13H9.4L9.8 -8.4Q9.8 -6.6 8 -6.6H5.4Z" fill={PAL.yellowShade} />
      </Child>
      {/* The step */}
      <rect x="34" y="80" width="44" height="24" rx="2" fill={PAL.green} />
      <rect x="68" y="80" width="10" height="24" rx="2" fill={PAL.greenShade} />
      <rect x="34" y="80" width="44" height="3" rx="1" fill={PAL.lime} opacity=".5" />
      <Shine d="M27 64Q28 74 34 80" width={3} opacity={0.8} />
      <Tick x={98} y={30} r={13} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
