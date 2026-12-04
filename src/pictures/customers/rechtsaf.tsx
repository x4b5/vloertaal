import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

/** The crossroads of "rechtdoor": the road ahead in perspective and a cross road from side to side. */
function Crossroads() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 42H43.7L52 14H68L76.3 42H110V62H82.3L96 108H24L37.7 62H10Z" fill={PAL.mist} />
      <path d="M10 62H37.7L36.5 66H10ZM82.3 62H110V66H83.5Z" fill={PAL.line} />
      <path d="M24 108L37.7 62M43.7 42L52 14M96 108L82.3 62M76.3 42L68 14M10 42H43.7M76.3 42H110M10 62H37.7M82.3 62H110" fill="none" stroke={PAL.steel} strokeWidth="2" />
    </g>
  );
}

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
