import type { JSX } from 'react';
import { Hand, PAL, SKIN, limb } from '../kit';
import { ChildBust } from '../child';
import { Bust } from '../bust';

export default {
  // "de ouder": the parent — Jada, the parent, holds her toddler (child.tsx) on her arm, close to her; the child
  // in a red shirt leans against her shoulder, her hand round its back.
  'w.ouder': () => (
    <g strokeLinejoin="round">
      <Bust who="jada" x={47.9} y={120} scale={0.8} expr="pleased" bold />
      {/* The toddler on her arm: body, then head */}
      <ChildBust x={82} y={112} scale={0.62} age="toddler" skin={SKIN.bram} hair="bob" tone="light" lash shirt={[PAL.red, PAL.redShade]} expr="joy" />
      {/* Her arm under the child and her hand on its back */}
      <path d="M40 108Q60 116 86 108" fill="none" stroke="#f0bb22" strokeWidth="11" strokeLinecap="round" />
      <path d={limb([82, 109], [96, 101], 8.4, 7.4)} fill={SKIN.jada[0]} />
      {/* Her flat hand on its back, seen from the side (5 December 2026, pose "side") */}
      <Hand pose="side" x={97} y={102} rotate={-8} scale={0.62} skin={SKIN.jada} mirror />
      {/* The child's arm round her neck */}
      <path d={limb([70, 90], [62, 94], 5.6, 4.8)} fill={PAL.red} />
      <path d={limb([62, 94], [58.6, 94.6], 4.6, 4)} fill={SKIN.bram[0]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
