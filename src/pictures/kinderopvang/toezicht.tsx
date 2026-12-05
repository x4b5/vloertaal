import type { JSX } from 'react';
import { Ground, PAL, SKIN } from '../kit';
import { Child } from '../child';
import { Bust } from '../bust';

export default {
  // "het toezicht": the supervision — Amina, the worker, stands at the back and keeps her eyes on two
  // toddlers (child.tsx) playing in front of her (a ball, a block); a light blue field of view goes from her eyes
  // over both children.
  'w.toezicht': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={74} cy={106} rx={38} ry={3.5} />
      {/* Her field of view */}
      <path d="M40 40L112 74V106H52Z" fill={PAL.ice} opacity=".45" />
      <Bust who="amina" x={38} y={112} scale={0.6} expr="pleased" bold />
      {/* The first toddler (child.tsx), sitting with a ball */}
      <Child x={60} y={105} s={1.02} age="toddler" sit skin={SKIN.bram} hair="short" tone="light" top={[PAL.orange, PAL.orangeShade]} legs={[PAL.navyLight, PAL.navy]} near={[[12, -16], [16.4, -12]]} />
      <circle cx="81.4" cy="98.4" r="6.4" fill={PAL.red} />
      <path d="M75.6 96.6Q81.4 100.4 87 96" fill="none" stroke={PAL.white} strokeWidth="1.8" />
      {/* The second toddler, sitting with a block */}
      <Child x={90} y={105} s={1.02} age="toddler" sit skin={SKIN.jada} hair="tails" tone="dark" lash top={[PAL.green, PAL.greenShade]} legs={[PAL.blue, PAL.blueShade]} near={[[12, -16], [16, -12.4]]}>
        <rect x="13.2" y="-17.6" width="8.4" height="8.4" rx="1.4" fill={PAL.yellow} />
      </Child>
    </g>
  ),
} as Record<string, () => JSX.Element>;
