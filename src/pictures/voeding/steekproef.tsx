import { pakje } from '../echt/dagding';
import { kratBlauwAchter, kratBlauwVoor } from '../echt/kratten';
import type { JSX } from 'react';
import { Hand, Move, PAL, SKIN } from '../kit';

export default {
  // "de steekproef": the spot check (you test a few products) — a blue crate full of the same packs in a
  // row; a hand (Jada's) takes one single pack by its sealed top and lifts it up out of it to check it.
  // On the intro card the hand lifts the pack up out of the crate. Once and slowly (one is taken out).
  'w.steekproef': () => (
    <g strokeLinejoin="round">
      <g transform="translate(9 19) scale(.84)">
      {kratBlauwAchter()}
      {[[34, 48], [50, 42], [66, 45], [46, 56], [62, 60], [80, 55]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y}) scale(.72) translate(-60 -34)`}>{pakje()}</g>)}
      {kratBlauwVoor()}
      </g>
      {/* The one pack, lifted out by the hand */}
      <Move kind="from" dy={30} once>
        {/* The sealed seam on top of the pack, held between finger and thumb */}
        <g transform="translate(0 -4)">{pakje()}</g>
        {/* The hand from above (the kit's "pinch", 5 December 2026) */}
        <Hand pose="pinch" x={52.8} y={0} rotate={180} scale={0.8} skin={SKIN.jada} sleeve={['#f0bb22', PAL.yellowShade]} mirror />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
