import type { JSX } from 'react';
import { PAL, SKIN, limb } from '../kit';
import { ChildBust } from '../child';
import { Bust } from '../bust';

export default {
  // "de ouder": the parent — Jada, the parent, holds her toddler (child.tsx) on her arm, close to her; the child
  // in a red shirt leans against her shoulder, her hand round its back.
  'w.ouder': () => (
    <g strokeLinejoin="round">
      {/* The toddler on her arm (body, then head); her arm from the shoulder under the child and her
          flat hand on its back, seen from the side (pose "side", 6 December 2026) */}
      <Bust who="jada" x={47.9} y={120} scale={0.8} expr="pleased" bold reach={[{ side: 'r', pose: 'side', x: 97, y: 102, rotate: -8, scale: 0.62, mirror: true, elbow: [74, 114], under: (
        <ChildBust x={82} y={112} scale={0.62} age="toddler" skin={SKIN.bram} hair="bob" tone="light" lash shirt={[PAL.red, PAL.redShade]} expr="joy" />
      ) }]} />
      {/* The child's arm round her neck */}
      <path d={limb([70, 90], [62, 94], 5.6, 4.8)} fill={PAL.red} />
      <path d={limb([62, 94], [58.6, 94.6], 4.6, 4)} fill={SKIN.bram[0]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
