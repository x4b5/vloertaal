import { Fingers } from '../samen';
import type { JSX } from 'react';
import { PAL, SKIN } from '../kit';
import { ChildBust } from '../child';
import { Bust } from '../bust';

export default {
  // "de mentor": the mentor, the worker who follows one child closely — Amina with one toddler (child.tsx) close
  // at her side, her hand on its shoulder; she holds up the child's own folder with its photo on it.
  'w.mentor': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The toddler at her side (child.tsx), her flat hand on its shoulder; the child's folder, with
          its photo (the same child), on her other hand, palm up under it; both arms from her
          shoulders (6 December 2026) */}
      <Bust who="amina" x={48} y={116} scale={0.76} expr="pleased" bold reach={[
        { side: 'r', pose: 'side', x: 88, y: 112, ownHand: <g />, elbow: [76, 108] },
        { side: 'l', pose: 'side', x: 13, y: 113, rotate: 78, scale: 0.4, mirror: true, elbow: [13, 121], hold: <g transform="translate(-1 25) scale(0.8)">
          <rect x="10" y="66" width="34" height="42" rx="3" fill={PAL.orangeShade} />
          <rect x="8" y="64" width="34" height="42" rx="3" fill={PAL.orange} />
          <rect x="14" y="70" width="22" height="20" rx="2" fill={PAL.white} />
          <ChildBust x={25} y={90} scale={0.21} age="toddler" skin={SKIN.bram} hair="short" tone="light" shirt={[PAL.yellow, PAL.yellowShade]} bold />
          <path d="M14 96H36M14 101H30" stroke={PAL.white} strokeWidth="2.2" />
        </g> },
      ]} />
      <ChildBust x={88.6} y={120} scale={0.52} age="toddler" skin={SKIN.bram} hair="short" tone="light" shirt={[PAL.yellow, PAL.yellowShade]} />
      <Fingers x={102.500} y={110} turn={62} s={0.6} skin={SKIN.amina} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
