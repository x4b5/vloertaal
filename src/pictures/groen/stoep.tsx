import type { JSX } from 'react';
import { PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "de stoep": the pavement (the path next to the road) — a street seen from the side and a little
  // above: the dark road with its white edge line in front, the kerb stone stepping up, and on the raised
  // pavement of grey tiles behind it Amina walking.
  'w.stoep': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The pavement: tiles, seen a little from above */}
      <path d="M4 62H116V84H4Z" fill={PAL.mist} />
      <path d="M4 73H116M22 62L18 84M46 62L44 84M70 62V84M94 62L96 84" stroke={PAL.line} strokeWidth="1.6" />
      {/* The kerb stone: its top and its face down to the road */}
      <rect x="4" y="84" width="112" height="4" fill={PAL.paper} />
      <rect x="4" y="88" width="112" height="7" fill={PAL.steel} />
      {/* The road with its edge line */}
      <path d="M4 95H116V114H4Z" fill={PAL.slate} />
      <path d="M8 104H112" stroke={PAL.white} strokeWidth="3" />
      {/* Amina, walking on the pavement */}
      <Figure who="amina" x={56} y={76} s={0.7} step={0.9} expr="neutral" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
