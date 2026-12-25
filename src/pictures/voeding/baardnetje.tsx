import { baardnet } from '../echt/dagding';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "het baardnetje": the beard net — Henk in his white work coat wears a light-blue net over his chin and
  // the beard round his mouth, held by elastic over his ears.
  'w.baardnetje': () => (
    <g strokeLinejoin="round">
      <Bust who="henk" x={60} y={128} scale={0.94} expr="neutral" bold />
      {/* The white work coat over the sloping shoulders and the hanging arms (6 December 2026) */}
      <path d="M23.6 128L24.6 99Q25.6 89.6 32.6 89.2Q41 89 50 93.4L60 114L70 93.4Q79 89 87.4 89.2Q94.4 89.6 95.4 99L96.4 128Z" fill={PAL.paper} />
      <path d="M81.4 97Q82.6 89.6 87.4 89.2Q94.4 89.6 95.4 99L96.4 128H84.2Z" fill={PAL.paperShade} />
      <path d="M38.8 99L36.4 128" fill="none" stroke={PAL.paperShade} strokeWidth="1.6" />
      <path d="M50 93.4L60 114L70 93.4" fill="none" stroke={PAL.paperShade} strokeWidth="2.4" />
      {/* Beard and net, turned with his face */}
      {baardnet()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
