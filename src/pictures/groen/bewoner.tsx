import { Ground } from '../kit';
import { PANNEN } from '../echt/huis';
import { WIT } from '../echt/huis';
import { Huis } from '../echt/huis';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "de bewoner": the resident (someone who lives here) — Amina at home, standing in front of her own
  // house: a small house with a red roof, a window and a blue front door, her bust in front of it.
  'w.bewoner': () => (
    <g strokeLinejoin="round">
      <Ground cx={78} cy={106} rx={36} ry={4} />
      <Huis x={81} y={106} s={1.16} muur={WIT} dak={PANNEN} deur={PAL.blue} />
      {/* Amina in front of her house */}
      <Bust who="amina" x={46} y={112} scale={0.66} expr="pleased" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
