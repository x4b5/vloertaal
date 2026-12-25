import { spanningstester, neonlicht } from '../echt/klusspul';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de spanningzoeker": the voltage tester — a small screwdriver lying on a slant, its red see-through
  // handle with a little lamp glowing orange inside, a steel shaft and a flat tip.
  'w.spanningzoeker': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* On the intro card the tip comes forward (to the contact), then the lamp lights up */}
      <Move kind="from" dx={-16} dy={12}>
        {spanningstester()}
        <Move kind="show">{neonlicht()}</Move>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
