import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';
import { ChildBust } from '../child';
import { Bust } from '../bust';

export default {
  // "de mentor": the mentor, the worker who follows one child closely — Amina with one toddler (child.tsx) close
  // at her side, her hand on its shoulder; she holds up the child's own folder with its photo on it.
  'w.mentor': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="amina" x={45.9} y={116} scale={0.76} expr="pleased" bold />
      {/* The toddler at her side (child.tsx), her flat hand on its shoulder */}
      <ChildBust x={88.6} y={120} scale={0.52} age="toddler" skin={SKIN.bram} hair="short" tone="light" shirt={[PAL.yellow, PAL.yellowShade]} />
      <Hand pose="side" x={69} y={110} rotate={80} scale={0.4} skin={SKIN.amina} sleeve={[PAL.greenShade, '#2a5e38']} arm={14} />
      {/* The child's folder, with its photo (the same child) */}
      <rect x="10" y="66" width="34" height="42" rx="3" fill={PAL.orangeShade} />
      <rect x="8" y="64" width="34" height="42" rx="3" fill={PAL.orange} />
      <rect x="14" y="70" width="22" height="20" rx="2" fill={PAL.white} />
      <ChildBust x={25} y={90} scale={0.21} age="toddler" skin={SKIN.bram} hair="short" tone="light" shirt={[PAL.yellow, PAL.yellowShade]} bold />
      <path d="M14 96H36M14 101H30" stroke={PAL.white} strokeWidth="2.2" />
      {/* Her other hand holding up the folder */}
      <Hand pose="side" x={44} y={116} rotate={-4} scale={0.4} skin={SKIN.amina} mirror />
    </g>
  ),
} as Record<string, () => JSX.Element>;
