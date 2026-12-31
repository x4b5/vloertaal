import { boomstammetje, juteKluit } from '../echt/vijfentwintigste';
import type { JSX } from 'react';
import { Kruin } from '../echt/groen';

export default {
  // "de kluit": the root ball (the soil around the roots) — a young tree standing on a big round ball of
  // soil wrapped in jute cloth, tied at the top round the trunk, a few roots poking out underneath.
  'w.kluit': () => (
    <g strokeLinejoin="round">
      {juteKluit()}
      {boomstammetje()}
      <Kruin bollen={[[47, 26, 12], [73, 25, 12], [60, 16, 12], [60, 28, 11]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
