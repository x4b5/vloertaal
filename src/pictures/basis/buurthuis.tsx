import { buurthuisZij } from '../echt/eenendertigste';
import { buurtglas, buurtpand } from '../echt/lijfdingen';
import type { JSX } from 'react';
import { Bust } from '../bust';
import { PAL } from '../kit';

export default {
  // "het buurthuis": the community centre — a low, wide building with a flat roof and a big window in
  // which neighbours sit together at a table with coffee; a string of coloured party flags hangs across
  // the front (something is going on for the whole neighbourhood).
  'w.buurthuis': () => (
    <g strokeLinejoin="round">
      {buurthuisZij()}
      {/* The front, a little askew: we stand to its left */}
      <g transform="matrix(.9 -.1 0 1 15 6.500)">
        {buurtpand()}
        <Bust who="amina" x={33} y={86} scale={0.24} expr="joy" />
        <Bust who="henk" x={59} y={86} scale={0.24} expr="pleased" look="l" />
        <rect x="20" y="84" width="52" height="5" rx="1.5" fill={PAL.wood} />
        <rect x="43" y="79" width="6" height="6" rx="1.5" fill={PAL.white} />
        {buurtglas()}
        {/* The party flags */}
        <path d="M8 22Q60 40 112 22" fill="none" stroke={PAL.slate} strokeWidth="1.8" />
        {[
          [18, 25.4, PAL.red],
          [32, 29.6, PAL.yellow],
          [46, 32, PAL.sky],
          [60, 32.8, PAL.green],
          [74, 32, PAL.orange],
          [88, 29.6, PAL.purple],
          [102, 25.4, PAL.red],
        ].map(([x, y, c]) => (
          <path key={x as number} d={`M${(x as number) - 5} ${y}H${(x as number) + 5}L${x} ${(y as number) + 10}Z`} fill={c as string} />
        ))}
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
