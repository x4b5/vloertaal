import type { JSX } from 'react';
import { Ground, PAL, SKIN } from '../kit';
import { Child } from '../child';
import { Figure } from '../bust';

export default {
  // "het toezicht": the supervision — Amina, the worker, stands at the back and keeps her eyes on two
  // toddlers (child.tsx) playing in front of her (a ball, a block); a light blue field of view goes from her eyes
  // over both children.
  'w.toezicht': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={62} cy={106} rx={52} ry={3.5} />
      <Figure who="amina" x={24} y={105} s={1.06} step={0.2} expr="pleased" gaze={[1, 1.4]} />
      {/* The first toddler (child.tsx), sitting with a ball */}
      <Child x={63} y={105} s={0.86} age="toddler" sit skin={SKIN.bram} hair="short" tone="light" top={[PAL.orange, PAL.orangeShade]} legs={[PAL.navyLight, PAL.navy]} near={[[12, -16], [16.4, -12]]} />
      <circle cx="82" cy="99.6" r="5.4" fill={PAL.red} />
      <path d="M77 98Q82 101.4 86.8 97.6" fill="none" stroke={PAL.white} strokeWidth="1.8" />
      {/* The second toddler, sitting with a block */}
      <Child x={98} y={105} s={0.86} age="toddler" sit skin={SKIN.jada} hair="tails" tone="dark" lash top={[PAL.green, PAL.greenShade]} legs={[PAL.blue, PAL.blueShade]} near={[[12, -16], [16, -12.4]]}>
        <rect x="13.2" y="-17.6" width="8.4" height="8.4" rx="1.4" fill={PAL.yellow} />
      </Child>
    </g>
  ),
} as Record<string, () => JSX.Element>;
