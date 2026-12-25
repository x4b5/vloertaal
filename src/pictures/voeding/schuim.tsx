import { schuimEmmer, zweefBellen } from '../echt/voedsel';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "het schuim": the foam — round 8, 5 December 2026: a blue bucket of soapy water with a big heap of
  // thick white foam rising over its rim, round bubbles with a grey shade below and a few loose bubbles
  // floating up. Before, the foam on a table: it read as snow or cotton wool. The shade is a clear grey
  // (PAL.silverShade), so the white foam reads on the white card too (5 December 2026).
  // On the intro card the loose bubbles float up off the heap (three rounds).
  'w.schuim': () => (
    <g>
      {schuimEmmer()}
      <Move kind="slow" dy={24}>
        {zweefBellen()}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
