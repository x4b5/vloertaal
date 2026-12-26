import { Crossroads } from '../gedeeld';
import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "rechtdoor": straight on — a crossroads in perspective with a big blue arrow straight up the
  // road ahead, across the cross road (the same crossroads as "linksaf" and "rechtsaf").
  'w.rechtdoor': () => {
    const arrow = (color: string, dy: number) => (
      <g transform={`translate(0 ${dy})`}>
        <path d="M60 100V36" fill="none" stroke={color} strokeWidth="14" strokeLinecap="round" />
        <path d="M60 12L80 36H40Z" fill={color} stroke={color} strokeWidth="5" strokeLinejoin="round" />
      </g>
    );
    return (
      <g>
        <Crossroads />
        {arrow(PAL.skyShade, 3.5)}
        {arrow(PAL.sky, 0)}
        <Shine d="M57 92V44" width={3} opacity={0.45} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
