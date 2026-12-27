import { toilet } from '../echt/bijplekken';
import type { JSX } from 'react';
import { Motion, Ground, PAL, SKIN } from '../kit';
import { Child } from '../child';
import { VerreArm } from './verrearm';

export default {
  // "de diarree": the diarrhoea — a toddler (the style-B child of child.tsx) with a sick face holds its
  // tummy with both hands, rumble lines on its belly, and hurries to the toilet next to it.
  'w.diarree': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={52} ry={4} />
      {/* The toilet: tank, bowl, seat, foot */}
      <g transform="matrix(-1 0 0 1 122 0)">{toilet()}</g>
      {/* The toddler (child.tsx), sick, its legs pressed together, both hands on its tummy */}
      <Child
        x={36} y={104} s={1.42} age="toddler" skin={SKIN.bram} hair="short" tone="brown"
        top={[PAL.purpleLight, PAL.purple]} legs={[PAL.navyLight, PAL.navy]} emotion="sick"
        near={[[9.2, -22.4], [3.6, -19.4]]} far={[[-9.2, -22.4], [-3.4, -20.2]]}
      >
        {/* The rumble in its tummy */}
        <path d="M-6.6 -25.6L-4 -27.4L-1.4 -25.6L1.2 -27.4L3.8 -25.6L6.4 -27.4" fill="none" stroke={PAL.purpleShade} strokeWidth="1.4" />
        <VerreArm arm={[[-8.8, -23], [-3.8, -20.6]]} kleur={PAL.purpleLight} skin={SKIN.bram} />
      </Child>
      {/* Hurry lines behind it */}
      <Motion x={12} y={70} dir={180} spread={50} n={3} len={6} gap={2} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
