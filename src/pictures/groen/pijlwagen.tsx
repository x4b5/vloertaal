import { pijlkar } from '../echt/eenendertigste';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de pijlwagen": the arrow trailer (a trailer with a big arrow that warns drivers) — a yellow road trailer
  // on one wheel, red-and-white stripes at the back, and on a post a big black board with a lit yellow arrow
  // pointing down to the left and four amber lamps in its corners.
  // On the intro card the trailer rolls in from the right (towed by its drawbar) and stops: once, slowly.
  'w.pijlwagen': () => (
    <g strokeLinejoin="round">
      <Move kind="slow" dx={40} once>
        {pijlkar()}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
