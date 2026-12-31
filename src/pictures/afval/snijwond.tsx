import { glasscherf } from '../echt/lijfdingen';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "de snijwond": the cut — an open hand, palm to us, with one short red cut across the palm (a mark, not a
  // wound drawn in detail), and the sharp shard of glass that did it, on the left.
  'w.snijwond': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The glass shard */}
      {glasscherf()}
      {/* The hand with the cut */}
      <Hand pose="open" x={68} y={104} scale={1.7} skin={SKIN.amina} sleeve={[PAL.blue, PAL.blueShade]} />
      <path d="M54 72L80 62" stroke={PAL.redLight} strokeWidth="7" opacity=".7" />
      <path d="M56 71L78 63" stroke={PAL.red} strokeWidth="3.4" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
