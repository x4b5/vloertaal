import { sloop } from '../echt/bijdingen';
import type { JSX } from 'react';

export default {
  // "de kussensloop": the pillowcase — a white pillowcase with a blue band at its open end; the light-blue
  // pillow sticks out of the opening on the right (half in).
  'w.kussensloop': () => (
    <g strokeLinejoin="round">
      {sloop()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
