import '../handwerk';
import { leuning } from '../echt/werkplaats';
import type { JSX } from 'react';
import { PAL, SKIN } from '../kit';
import { Vat } from '../vak/delen';

export default {
  // "de leuning": the railing — a yellow guard rail along the edge of a concrete platform: three
  // posts, a thick round top rail, a middle rail and a toe board; a hand holds on to the top rail:
  // the fist round the tube (pose "stang": the back of the hand, the fingers over the rail), the forearm in a blue sleeve coming up at a slant from the bottom right.
  'w.leuning': () => {
    return (
      <g>
        {leuning()}
        {/* The hand over the top rail as the one who holds on sees it: knuckles on top, the thumb under the rail
            (grip `stuur`, 28 December 2026: the flat hand looked stuck on), the forearm coming up from the bottom right */}
        <Vat v="reling" op={[46, 33]} as={0} s={1.3} arm={[48, 60]} wie={{ skin: SKIN.amina, kleur: [PAL.blue, PAL.blueShade] }} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
