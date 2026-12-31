import { speelspul } from '../echt/gieten';
import { kratRoodAchter, kratRoodVoor } from '../echt/kratten';
import type { JSX } from 'react';

export default {
  // "het speelgoed": the toys — an open red toy crate full of toys: a teddy bear, a big ball, a toy block
  // and a little yellow car on top.
  'w.speelgoed': () => (
    <g>
      {kratRoodAchter()}
      {speelspul()}
      {kratRoodVoor()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
