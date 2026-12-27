import { Reikt, type Moment } from '../reikt';
import { druif } from '../echt/bijplekken';
import type { JSX } from 'react';
import { Motion, PAL, SKIN } from '../kit';
import { ChildBust } from '../child';

export default {
  // "zich verslikken": to choke (food goes the wrong way) — a toddler (the style-B child of child.tsx) leans forward and coughs, eyes
  // squeezed shut, mouth open; a piece of grape comes out with cough lines. Amina beside it pats its back.
  // On the intro card the hand pats the back (three rounds).
  'w.verslikken': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(26 27) scale(.78)">
      {/* The toddler (child.tsx), bent forward, coughing with its eyes squeezed shut */}
      <g transform="translate(11 0) rotate(20 50 134)">
        <ChildBust
          x={50} y={134} scale={1.1} age="toddler" skin={SKIN.bram} hair="curls" tone="light"
          shirt={[PAL.green, PAL.greenShade]} emotion="pain" mouth="open"
        />
      </g>
      {/* The piece of grape and the cough lines */}
      <g transform="translate(8 4)">{druif()}</g>
      <Motion x={88} y={84} dir={18} spread={64} n={3} len={6} gap={7} width={2.4} color={PAL.line} />
      </g>
      {/* Amina beside it, her flat hand patting the back */}
      <Reikt ms={2200} momenten={Array.from({ length: 6 }, (_, i): Moment => [i / 6, { x: i % 2 ? 57 : 50 }])} who="amina" x={24} y={122} scale={0.7} emotion="worried" reach={[{ side: 'r', pose: 'side', x: 57, y: 109, rotate: 60, scale: 0.54, elbow: [48, 121] }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
