import { werkmobiel } from '../echt/negenentwintigste';
import type { JSX } from 'react';

export default {
  // "de werktelefoon": the work phone — a smartphone in a sturdy orange work case with thick corners, standing up;
  // on its screen a brown briefcase (work) and below it a row of app tiles.
  'w.werktelefoon': () => (
    <g>
      {werkmobiel()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
