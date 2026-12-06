import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "de kruipruimte": the crawl space — the floor of a house cut through: a hatch in the wooden floor
  // stands open, and under the floor the low dark space with its pipes (a grey drain pipe, a copper
  // pipe) and the sand at the bottom; a hand holds a torch above the hatch and its light shines down in.
  'w.kruipruimte': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The space under the floor, its foundation walls and the sand */}
      <rect x="4" y="50" width="112" height="58" fill={PAL.slateDark} stroke={PAL.steelDark} strokeWidth="2" />
      <rect x="4" y="50" width="8" height="58" fill={PAL.steel} />
      <rect x="108" y="50" width="8" height="58" fill={PAL.steel} />
      <path d="M12 100Q40 94 70 99Q92 102 108 98V108H12Z" fill={PAL.card} />
      {/* The light of the torch, down through the hatch */}
      <path d="M58 40L36 100H86L66 40Z" fill={PAL.yellowShine} opacity=".55" />
      {/* The pipes */}
      <path d="M12 64H108" stroke={PAL.mist} strokeWidth="7" />
      <path d="M12 78H108" stroke={PAL.clay} strokeWidth="4" />
      <path d="M30 50V61M90 50V61" stroke={PAL.steel} strokeWidth="2" />
      {/* The floor with the hatch opening */}
      <path d="M2 40H46V50H2Z" fill={PAL.wood} />
      <path d="M76 40H118V50H76Z" fill={PAL.wood} />
      <path d="M2 47H46M76 47H118" stroke={PAL.woodShade} strokeWidth="3" />
      {/* The hatch lid, standing open */}
      <path d="M46 40L22 12L28 8L52 38Z" fill={PAL.woodShade} />
      <path d="M46 40L22 12L26 9.6L50 38Z" fill={PAL.wood} />
      {/* The torch, held over the hatch, shining down */}
      <rect x="57" y="14" width="10" height="24" rx="2" fill={PAL.slate} stroke={PAL.steel} strokeWidth="1.4" />
      <rect x="55.5" y="34" width="13" height="7" rx="1.6" fill={PAL.yellow} />
      <Hand pose="hold" x={62} y={2} rotate={180} scale={0.62} skin={SKIN.henk} sleeve={[PAL.blue, PAL.blueShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
