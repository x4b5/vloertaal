import type { JSX } from 'react';
import { Hand, Motion, Move, PAL, SKIN } from '../kit';
import { ChildBust } from '../child';

export default {
  // "zich verslikken": to choke (food goes the wrong way) — a toddler (the style-B child of child.tsx) leans forward and coughs, eyes
  // squeezed shut, mouth open; a piece of grape comes out with cough lines. An adult's hand pats its back.
  // On the intro card the hand pats the back (three rounds).
  'w.verslikken': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The toddler (child.tsx), bent forward, coughing with its eyes squeezed shut */}
      <g transform="rotate(20 50 134)">
        <ChildBust
          x={50} y={134} scale={1.1} age="toddler" skin={SKIN.bram} hair="curls" tone="light"
          shirt={[PAL.green, PAL.greenShade]} emotion="pain" mouth="open"
        />
      </g>
      {/* The piece of grape and the cough lines */}
      <circle cx="108" cy="91" r="5.6" fill={PAL.purple} />
      <circle cx="106.6" cy="89.6" r="1.8" fill={PAL.purpleLight} />
      <Motion x={96} y={85} dir={10} spread={70} n={3} len={8} gap={15} color={PAL.line} />
      {/* The adult's flat hand, patting the back (hands of 5 December 2026, pose "side") */}
      <Move kind="fast" dx={-22}>
        <Hand pose="side" x={25} y={104} rotate={42} scale={0.66} skin={SKIN.amina} sleeve={[PAL.purple, PAL.purpleShade]} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
