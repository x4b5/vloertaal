import type { JSX } from 'react';
import { Hand, Move, PAL, SKIN, Shine, limb } from '../kit';

export default {
  // "de adrenalinepen": the adrenaline pen — a leg from the side, sitting (blue trousers): the thigh
  // level from the left, the knee, the shin going down to a shoe. A fat yellow medicine pen with a blue safety
  // cap at the top and a big orange tip stands straight on the outside of the thigh, its orange tip
  // pressed against it, held in a fist (pose "grip") from the right. No needle is shown.
  // On the intro card the pen is pressed down onto the thigh, once.
  'w.adrenalinepen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The leg in blue trousers: the thigh level from the left, the knee, the shin down to the shoe */}
      <path d={limb([84, 82], [92, 102], 24, 18)} fill={PAL.blueShade} />
      <path d="M86 100H104Q110 100 110 106V108H84Z" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
      <path d={limb([-8, 82], [84, 82], 34, 26)} fill={PAL.blue} />
      <path d="M-8 92H90Q96 92 97 86Q99 96 88 96H-8Z" fill={PAL.blueShade} />
      <path d="M6 70H66" stroke={PAL.blueLight} strokeWidth="3" opacity=".7" />
      <path className="pic-fine" d="M16 83H78" stroke={PAL.blueShade} strokeWidth="1.4" opacity=".7" />
      <Move kind="fast" dy={-22} once>
        {/* The pen: the big orange tip on the thigh, the yellow body, the blue cap */}
        <rect x="47" y="52" width="20" height="18" rx="2.4" fill={PAL.orange} />
        <rect x="59" y="52" width="8" height="18" rx="2" fill={PAL.orangeShade} />
        <rect x="46" y="10" width="22" height="46" rx="3" fill={PAL.yellow} />
        <rect x="60" y="10" width="8" height="46" rx="2.4" fill={PAL.yellowShade} />
        <rect x="49" y="2" width="16" height="11" rx="2.4" fill={PAL.sky} />
        <rect x="59" y="2" width="6" height="11" rx="2" fill={PAL.skyShade} />
        <Shine d="M50 16V24" color={PAL.yellowShine} width={2.8} opacity={0.9} />
        {/* The fist round the pen, from the right: the pen shows above and below it (pose "grip") */}
        <Hand pose="grip" x={70.6} y={34} rotate={-90} scale={0.9} skin={SKIN.henk} sleeve={[PAL.green, PAL.greenShade]} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
