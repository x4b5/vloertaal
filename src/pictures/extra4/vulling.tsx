import { kies, kiesvulling } from '../echt/veertiende';
import type { JSX } from 'react';
import { Sparkle, Move } from '../kit';

export default {
  // "de vulling": the filling (the dentist closes the hole in a tooth) — the same big molar as "het
  // gaatje", but the hole in its top is closed by a light grey patch with a shine (no hole), and a
  // sparkle. On the intro card the hole is still open, the patch comes down into it and closes it,
  // then the sparkle appears (once: the hole is filled).
  'w.vulling': () => (
    <g>
      {kies()}
      <Move kind="from" dy={-30} once>{kiesvulling()}</Move>
      <Move kind="show">
        <Sparkle x={102} y={20} r={9} />
        <Sparkle x={16} y={80} r={6} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
