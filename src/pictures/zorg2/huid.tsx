import { onderarm } from '../echt/achter';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';


export default {
  // "de huid": the skin — a big bare forearm and hand lying across the picture; a finger from above points
  // at the skin of the forearm, where a ring marks a patch of it with its fine lines.
  'w.huid': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {onderarm()}
      <Hand pose="side" x={76} y={81.6} rotate={90} scale={0.92} skin={SKIN.amina} />
      {/* The finger pointing at it */}
      <Hand pose="point" x={50} y={40} rotate={180} scale={0.6} skin={SKIN.henk} sleeve={[PAL.white, PAL.paperShade]} arm={86} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
