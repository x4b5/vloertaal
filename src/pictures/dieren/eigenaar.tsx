import type { JSX } from 'react';
import { TRUI } from '../leven/vreemde';
import { ArmErbij } from '../handen';
import { Ground, SKIN } from '../kit';
import { StrangerBust } from '../bust';
import { ZitHond } from '../echt/dieren';

export default {
  // "de eigenaar": the owner (of the pet: the lesson "The owner and the pet") — a man in his own
  // clothes (the stranger in a jumper: not one of the workers, not
  // the vet) bends his hand to his own dog and strokes its head; the brown dog sits close against him
  // and looks up at him: it is his. Round 8: the man big, as a bust, his hand on the dog.
  'w.eigenaar': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={84} cy={106} rx={30} ry={4} />
      <StrangerBust x={36} y={126} scale={0.72} expr="pleased" trui={TRUI} />
      <ZitHond x={99} y={106} s={0.66} flip up />
      {/* His arm round to the dog, the hand on its neck */}
      <ArmErbij from={[58, 107]} elbow={[63, 119]} to={[81, 95]} w={13.4} rotate={40} scale={0.5} skin={SKIN.henk} sleeve={TRUI} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
