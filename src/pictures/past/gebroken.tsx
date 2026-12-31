import { gebroken } from '../echt/allerlei';
import type { JSX } from 'react';

export default {
  // "gebroken": broken — a drinking glass broken in two on the floor: the bottom half still
  // standing with a jagged edge, the top half with its round rim lying on its side next to it,
  // small pieces round them and a little water spilt.
  'w.gebroken': () => (
    <g>
      {gebroken()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
