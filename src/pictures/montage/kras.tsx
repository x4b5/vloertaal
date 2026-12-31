import { Auto } from '../echt/voertuigen';
import { krasplek } from '../echt/tiende';
import type { JSX } from 'react';

export default {
  // "de kras": the scratch — a blue car seen from its front corner: a long bright scratch through the paint, over both
  // doors.
  'w.kras': () => (
    <g>
      <Auto x={85} y={108} s={1.7} />
      <g transform="translate(22 18) scale(.6) rotate(9 62 78)">{krasplek()}</g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
