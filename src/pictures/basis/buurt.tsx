import { boom } from '../echt/groen';
import { PANNEN } from '../echt/huis';
import { WIT } from '../echt/huis';
import { Huis } from '../echt/huis';
import type { JSX } from 'react';
import { PAL } from '../kit';

export default {
  // "de buurt": the neighbourhood — a round green patch with several houses close together (white,
  // red and grey roofs), trees between them and a path running through: the homes around yours.
  'w.buurt': () => (
    <g strokeLinejoin="round">
      {/* The ground of the neighbourhood and the path */}
      <ellipse cx="60" cy="88" rx="54" ry="20" fill={PAL.leaf} />
      <path d="M60 88Q60 98 72 104" stroke={PAL.card} strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M20 84Q40 92 60 88Q80 84 100 90" stroke={PAL.card} strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* Back row */}
      <Huis x={24} y={78} s={0.6} muur={WIT} />
      <g transform="translate(45 42) scale(0.26)">{boom()}</g>
      <Huis x={92} y={74} s={0.58} dak={PANNEN} muur={['#e8c98a', '#b28f4f']} />
      {/* Front row */}
      <Huis x={42} y={98} s={0.72} deur={PAL.blue} />
      <g transform="translate(-2 74) scale(0.24)">{boom()}</g>
      <Huis x={90} y={104} s={0.68} muur={WIT} dak={PANNEN} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
