import { dekbedVouw } from '../echt/bijdingen';
import type { JSX } from 'react';

export default {
  // "het dekbed": the duvet — a thick white quilted duvet, folded double into a soft puffy block: the
  // quilting seams and puffed squares on top, the two rounded folds of the layers in front.
  'w.dekbed': () => (
    <g strokeLinejoin="round">
      {dekbedVouw()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
