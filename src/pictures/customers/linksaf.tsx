import { Crossroads } from '../gedeeld';
import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

/** The turning arrow on the crossroads: up the road, then round the corner to the left. */
function TurnOnRoad() {
  const arrow = (color: string, dy: number) => (
    <g transform={`translate(0 ${dy})`}>
      <path d="M62 100V66Q62 52 48 52H34" fill="none" stroke={color} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 52L35 33V71Z" fill={color} stroke={color} strokeWidth="5" strokeLinejoin="round" />
    </g>
  );
  return (
    <g>
      <Crossroads />
      {arrow(PAL.skyShade, 3.5)}
      {arrow(PAL.sky, 0)}
      <Shine d="M59 92V67Q59 56 50 55" width={3} opacity={0.45} />
    </g>
  );
}

export default {
  // "linksaf": turn left — the crossroads of "rechtdoor"; the blue arrow goes up the road and
  // turns left into the cross road ("links" is the bare arrow; this one is on the road).
  'w.linksaf': () => (
    <g>
      <TurnOnRoad />
    </g>
  ),
} as Record<string, () => JSX.Element>;
