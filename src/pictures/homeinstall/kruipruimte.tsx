import { kruipruimteOnder } from '../echt/werkdingen';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "de kruipruimte": the crawl space — the floor of a house cut through: a hatch in the wooden floor
  // stands open, and under the floor the low dark space with its pipes (a grey drain pipe, a copper
  // pipe) and the sand at the bottom; a hand holds a torch above the hatch and its light shines down in.
  'w.kruipruimte': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {kruipruimteOnder()}
      {/* The torch, held over the hatch, shining down */}
      <rect x="57" y="14" width="10" height="24" rx="2" fill={PAL.slate} stroke={PAL.steel} strokeWidth="1.4" />
      <rect x="55.5" y="34" width="13" height="7" rx="1.6" fill={PAL.yellow} />
      <Hand pose="hold" x={62} y={2} rotate={180} scale={0.62} skin={SKIN.henk} sleeve={[PAL.blue, PAL.blueShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
