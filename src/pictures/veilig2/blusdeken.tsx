import { blusKoker, blusLap } from '../echt/veilig';
import type { JSX } from 'react';
import { Hand, Move, SKIN } from '../kit';

export default {
  // "de blusdeken": the fire blanket — a red pouch on the wall with a white flame mark, and a hand pulling
  // the off-white blanket half out of its bottom by one of its two black tapes.
  // Once and slowly: the hand pulls the blanket down out of the pouch.
  'w.blusdeken': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The blanket comes down out of the case, pulled by its tape */}
      <Move kind="from" dy={-30} once>
        {blusLap()}
        {/* The fingers round the tape */}
        <Hand pose="hold" x={42} y={113} rotate={-8} scale={0.62} skin={SKIN.amina} sleeve={['#357646', '#2a5e38']} arm={40} />
      </Move>
      {blusKoker()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
