import type { JSX } from 'react';
import { PAL, SKIN } from '../kit';
import { Child } from '../child';
import { Bust } from '../bust';

export default {
  // "de ouder": the parent — Jada, the parent, holds her toddler (child.tsx) on her arm, close to her; the child
  // in a red shirt leans against her shoulder, her hand round its back.
  'w.ouder': () => (
    <g strokeLinejoin="round">
      {/* The toddler sits on her arm, whole, its legs down and an arm round her neck; her forearm goes
          under it from her own elbow (the owner, 24 December 2026: no half child in the air) */}
      <Bust who="jada" x={43} y={120} scale={0.8} expr="pleased" bold reach={[{ side: 'r', pose: 'side', x: 73, y: 107, rotate: -84, scale: 0.5, elbow: [100, 110], under: (
        <Child x={84} y={116} s={1.42} left age="toddler" sit="side" skin={SKIN.bram} hair="bob" tone="light" lash top={[PAL.red, PAL.redShade]} legs={[PAL.navyLight, PAL.navy]} expr="joy"
          near={[[8, -23], [13.6, -20.6]]} />
      ) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
