import { weegschaal } from '../echt/vijfentwintigste';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

export default {
  // "wegen": to weigh — a wedge of yellow cheese on the steel pan of a blue dial scale; the red needle on
  // the big white dial has swung round to show how much it weighs.
  // On the intro card the needle swings up from zero (three rounds: work you do again and again).
  'w.wegen': () => (
    <g strokeLinejoin="round">
      {weegschaal()}
      <Move kind="turn" turn={-100} at={[60, 79]}>
        <path d="M60 79L74 68" stroke={PAL.red} strokeWidth="4" strokeLinecap="round" />
      </Move>
      <circle cx="60" cy="79" r="3.4" fill={PAL.slateDark} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
