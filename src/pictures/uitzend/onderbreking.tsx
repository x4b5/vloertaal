import { maandGat, pauzeknop } from '../echt/achttiende';
import type { JSX } from 'react';

export default {
  // "de onderbreking": the break (a time without work between two contracts) — a time line with two blue
  // blocks of work and a clear empty gap between them (a dashed, empty slot); over the gap an orange pause
  // sign.
  'w.onderbreking': () => (
    <g>
      {maandGat()}
      {pauzeknop()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
