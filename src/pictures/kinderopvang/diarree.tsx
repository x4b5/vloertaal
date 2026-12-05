import type { JSX } from 'react';
import { Ground, Motion, PAL, SKIN, Shine } from '../kit';
import { Child } from '../child';

export default {
  // "de diarree": the diarrhoea — a toddler (the style-B child of child.tsx) with a sick face holds its
  // tummy with both hands, rumble lines on its belly, and hurries to the toilet next to it.
  'w.diarree': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={52} ry={4} />
      {/* The toilet: tank, bowl, seat, foot */}
      <rect x="88" y="34" width="20" height="34" rx="4" fill={PAL.paperShade} />
      <rect x="88" y="34" width="14" height="34" rx="4" fill={PAL.white} />
      <path d="M66 66H108V74Q108 90 92 92H86Q70 90 66 74Z" fill={PAL.white} />
      <path d="M98 66H108V74Q108 88 98 91Z" fill={PAL.paperShade} />
      <rect x="64" y="62" width="46" height="6" rx="3" fill={PAL.mist} />
      <path d="M80 92H98L100 104H78Z" fill={PAL.paperShade} />
      {/* The toddler (child.tsx), sick, its legs pressed together, both hands on its tummy */}
      <Child
        x={36} y={104} s={1.42} age="toddler" skin={SKIN.bram} hair="short" tone="brown"
        top={[PAL.purpleLight, PAL.purple]} legs={[PAL.navyLight, PAL.navy]} emotion="sick"
        near={[[9.2, -22.4], [3.6, -19.4]]} far={[[-9.2, -22.4], [-3.4, -20.2]]}
      >
        {/* The rumble in its tummy */}
        <path d="M-6.6 -25.6L-4 -27.4L-1.4 -25.6L1.2 -27.4L3.8 -25.6L6.4 -27.4" fill="none" stroke={PAL.purpleShade} strokeWidth="1.4" />
      </Child>
      {/* Hurry lines behind it */}
      <Motion x={12} y={70} dir={180} spread={50} n={3} len={6} gap={2} />
      <Shine d="M92 40V56" width={2.6} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
