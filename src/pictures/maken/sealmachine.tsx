import { sealKop, sealOnder, sealRand } from '../echt/restjes';
import type { JSX } from 'react';
import { Move } from '../kit';



export default {
  // "de sealmachine": the sealing machine — a tray sealer: a steel base with a black food tray on it,
  // clear film over the food and a thin red hot line round the rim where the film is sealed; above it
  // a blue head on two steel posts with a red-hot plate underneath, and red heat waves coming off it.
  'w.sealmachine': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {sealOnder()}
      <Move kind="show">{sealRand()}</Move>
      {/* The hot head comes down onto the tray */}
      <Move kind="from" dy={-6}>{sealKop()}</Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
