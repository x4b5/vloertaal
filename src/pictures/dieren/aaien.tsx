import { Strijkt } from '../film';
import type { JSX } from 'react';
import { Hond } from '../echt/dieren';
import { Ground, Hand, PAL, SKIN } from '../kit';

export default {
  // "aaien": to stroke, to pet — a hand laid flat on the brown dog's head, stroking it from the brow
  // back over the crown; the dog is calm, its eyes shut, a small smile.
  // On the intro card the hand strokes back over its head.
  'w.aaien': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={52} cy={110} rx={42} ry={4} />
      <Hond x={52} y={109} s={0.98} rustig />
      {/* The back of the hand on its crown, the fingers to the back of its head; the way it strokes */}
      <Strijkt n={3} ms={3600} dx={15} dy={1} op={[0, -7]}><Hand pose="side" x={101} y={24} rotate={-101} scale={0.6} skin={SKIN.bram} sleeve={[PAL.green, PAL.greenShade]} mirror arm={81} /></Strijkt>
      <path d="M50 22Q58 14 70 13" fill="none" stroke={PAL.line} strokeWidth="2.6" />
      <path d="M50 22L51.4 15.6M50 22L56.6 21.6" fill="none" stroke={PAL.line} strokeWidth="2.6" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
