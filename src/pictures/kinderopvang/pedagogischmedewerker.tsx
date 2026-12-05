import type { JSX } from 'react';
import { Hand, PAL, SKIN, limb } from '../kit';
import { ChildBust } from '../child';
import { Bust } from '../bust';

export default {
  // "de pedagogisch medewerker": the childcare worker — Jada at work in the group: a green lanyard with
  // her staff badge round her neck, a toddler on either side of her (child.tsx), her hands on their shoulders.
  'w.pedagogischmedewerker': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="jada" x={60} y={116} scale={0.8} expr="pleased" bold />
      {/* The lanyard and the badge */}
      <path d="M50 70L58 92M70 70L62 92" stroke={PAL.green} strokeWidth="3" />
      <rect x="51" y="90" width="18" height="16" rx="2.4" fill={PAL.white} />
      <rect x="51" y="90" width="18" height="5" rx="2.4" fill={PAL.green} />
      <circle cx="56" cy="100" r="2.6" fill={PAL.line} />
      <path d="M61 99H66M61 102H65" stroke={PAL.line} strokeWidth="1.4" />
      {/* A toddler on either side (child.tsx), her flat hands on their shoulders */}
      <ChildBust x={24} y={120} scale={0.42} age="toddler" skin={SKIN.henk} hair="tails" tone="blond" lash shirt={[PAL.red, PAL.redShade]} />
      <ChildBust x={96} y={120} scale={0.42} age="toddler" skin={SKIN.amina} hair="short" tone="dark" shirt={[PAL.sky, PAL.skyShade]} />
      <path d={limb([47, 116], [42.4, 108.6], 6, 5)} fill={SKIN.jada[0]} />
      <Hand pose="side" x={42.6} y={108.8} rotate={-94} scale={0.3} skin={SKIN.jada} mirror />
      <path d={limb([73, 116], [77.6, 108.6], 6, 5)} fill={SKIN.jada[0]} />
      <Hand pose="side" x={77.4} y={108.8} rotate={94} scale={0.3} skin={SKIN.jada} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
