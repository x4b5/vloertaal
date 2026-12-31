import { verzegeldeDoos } from '../echt/negentiende';
import type { JSX } from 'react';

export default {
  // "de verzegeling": the seal (a sticker or tape that shows the box was never opened) — a closed box
  // with a red seal strip stuck over the seam of its lid and down its front: a silver stripe across it
  // and small cuts along its edges, so it tears when the box is opened.
  'w.verzegeling': () => (
    <g>
      {verzegeldeDoos()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
