import { Crossroads } from '../gedeeld';
import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

/** The turning arrow on the crossroads: up the road, then round the corner to the right (drawn as in "linksaf", mirrored). */
function TurnOnRoad() {
  const arrow = (color: string, dy: number) => (
    <g transform={`translate(0 ${dy})`}>
      <path d="M58 100V66Q58 52 72 52H86" fill="none" stroke={color} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M108 52L85 33V71Z" fill={color} stroke={color} strokeWidth="5" strokeLinejoin="round" />
    </g>
  );
  return (
    <g>
      <Crossroads />
      {arrow(PAL.skyShade, 3.5)}
      {arrow(PAL.sky, 0)}
      <Shine d="M55 92V66Q55 49.4 70 49.2" width={3} opacity={0.45} />
    </g>
  );
}

export default {
  // "linksaf": turn right — the mirror of "linksaf": the crossroads of "rechtdoor", the blue
  // arrow goes up the road and turns right into the cross road ("rechts" is the bare arrow).
  'w.rechtsaf': () => (
    <g>
      <TurnOnRoad />
    </g>
  ),
} as Record<string, () => JSX.Element>;
