import type { JSX } from 'react';
import { TRUI } from '../leven/vreemde';
import { Ground, PAL } from '../kit';
import { Figure } from '../bust';
import { ZitHond } from '../echt/dieren';

export default {
  // "de eigenaar": the owner (of the pet: the lesson "The owner and the pet") — a man in his own
  // clothes (the stranger in a jumper: not one of the workers, not
  // the vet) bends his hand to his own dog and strokes its head; the brown dog sits close against him
  // and looks up at him: it is his. Round 8: the man big, as a bust, his hand on the dog.
  'w.eigenaar': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={56} cy={110} rx={50} ry={4} />
      {/* The owner with the dog on its lead: the loop round the fist, the other end at the collar */}
      <path d="M53 66Q68 96 89.500 83" fill="none" stroke={PAL.redShade} strokeWidth="1.800" />
      <Figure who="stranger" trui={TRUI} x={34} y={109} s={1.06} step={0.1} expr="pleased" near={[[12, -58], [18, -44]]} />
      <path d="M50 60Q46 66 51 69Q56 69 55 63" fill="none" stroke={PAL.red} strokeWidth="1.800" />
      <ZitHond x={95} y={109} s={0.58} flip up />
    </g>
  ),
} as Record<string, () => JSX.Element>;
