import { Strijkt } from '../film';
import { druif } from '../echt/bijplekken';
import type { JSX } from 'react';
import { Motion, Hand, PAL, SKIN } from '../kit';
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
      {druif()}
      <Motion x={78} y={83} dir={18} spread={64} n={3} len={6} gap={7} width={2.4} color={PAL.line} />
      {/* The adult's flat hand, patting the back (hands of 5 December 2026, pose "side") */}
      <Strijkt zaag n={3} ms={2200} dx={-15} dy={3}>
        <Hand pose="side" x={25} y={108} rotate={34} scale={0.66} skin={SKIN.amina} sleeve={[PAL.purple, PAL.purpleShade]} />
      </Strijkt>
    </g>
  ),
} as Record<string, () => JSX.Element>;
