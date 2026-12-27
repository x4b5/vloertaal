import { Strijkt } from '../film';
import { mes, snijplank } from '../echt/snijden';
import { kruiden } from '../echt/handdingen';
import '../handwerk';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "hakken": to chop (very small) — on a wooden board a heap of tiny green herb bits; a chef's knife with its
  // point on the board rocks up and down over them, a hand on its black handle.
  // On the intro card the knife rocks on its point (three rounds: chopping is done again and again).
  'w.hakken': () => (
    <g strokeLinejoin="round">
      {snijplank()}
      {kruiden()}
      {/* The knife, its point on the board, rocking over the herbs */}
      <Strijkt klap n={6} ms={3000} turn={-17} at={[12, 86]}>
        <g transform="translate(8 11) rotate(-17 8 74)">
          {mes()}
          {/* The hand from above, its back towards us, the fingers round the handle */}
          <Hand pose="stang" x={102} y={36} rotate={186} scale={0.78} skin={SKIN.henk} sleeve={[PAL.paper, PAL.paperShade]} arm={90} />
        </g>
      </Strijkt>
    </g>
  ),
} as Record<string, () => JSX.Element>;
