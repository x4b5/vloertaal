import { blusKoker, blusLap } from '../echt/veilig';
import type { JSX } from 'react';
import { Move } from '../kit';
import { AMINA, Vat } from '../vak/delen';

export default {
  // "de blusdeken": the fire blanket — a red pouch on the wall with a white flame mark, and two hands
  // pulling the off-white blanket half out of its bottom by its two black tapes.
  // Once and slowly: the hands pull the blanket down out of the pouch.
  'w.blusdeken': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The blanket comes down out of the case, pulled by its tape */}
      <Move kind="from" dy={-30} once>
        {blusLap()}
        {/* A fist round each tape */}
        <Vat v="kam" op={[41, 106]} as={90} s={0.62} arm={[4, 60]} wie={AMINA} />
        <g transform="translate(136 0) scale(-1 1)"><Vat v="kam" op={[41, 106]} as={90} s={0.62} arm={[4, 60]} wie={AMINA} /></g>
      </Move>
      {blusKoker()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
