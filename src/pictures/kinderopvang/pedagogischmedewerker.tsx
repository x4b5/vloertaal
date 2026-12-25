import { Fingers } from '../samen';
import type { JSX } from 'react';
import { PAL, SKIN } from '../kit';
import { ChildBust } from '../child';
import { Bust } from '../bust';

export default {
  // "de pedagogisch medewerker": the childcare worker — Jada at work in the group: a green lanyard with
  // her staff badge round her neck, a toddler on either side of her (child.tsx), her hands on their shoulders.
  'w.pedagogischmedewerker': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* A toddler on either side (child.tsx), her flat hands on their shoulders, her arms from the
          shoulders, the elbows down (6 December 2026) */}
      <Bust who="jada" x={60} y={116} scale={0.8} expr="pleased" bold reach={[
        { side: 'l', pose: 'side', x: 24, y: 112, ownHand: <g />, elbow: [32, 110] },
        { side: 'r', pose: 'side', x: 96, y: 112, ownHand: <g />, elbow: [88, 110] },
      ]} />
      <ChildBust x={22} y={120} scale={0.46} age="toddler" skin={SKIN.henk} hair="tails" tone="blond" lash shirt={[PAL.red, PAL.redShade]} />
      <ChildBust x={98} y={120} scale={0.46} age="toddler" skin={SKIN.amina} hair="short" tone="dark" shirt={[PAL.sky, PAL.skyShade]} />
      <Fingers x={11.500} y={110} turn={-62} s={0.55} skin={SKIN.jada} />
      <Fingers x={108.500} y={110} turn={62} s={0.55} skin={SKIN.jada} />
      {/* The lanyard and the badge */}
      <path d="M51 84L58 94M69 84L62 94" stroke={PAL.green} strokeWidth="3" />
      <rect x="51" y="90" width="18" height="16" rx="2.4" fill={PAL.white} />
      <rect x="51" y="90" width="18" height="5" rx="2.4" fill={PAL.green} />
      <circle cx="56" cy="100" r="2.6" fill={PAL.line} />
      <path d="M61 99H66M61 102H65" stroke={PAL.line} strokeWidth="1.4" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
