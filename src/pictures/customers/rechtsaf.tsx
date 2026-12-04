import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

/** The crossroads of "rechtdoor": the road ahead in perspective and a cross road from side to side. */
function Crossroads() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 42H45.3L55 12H65L74.7 42H110V62H81.1L96 108H24L38.9 62H10Z" fill={PAL.mist} />
      <path d="M10 62H38.9L37.6 66H10ZM81.1 62H110V66H82.4Z" fill={PAL.line} />
      {/* White lane marks down the middle of each road */}
      <path d="M60 104V94M60 86V78M60 34V28M60 22V18M14 52H22M30 52H38M82 52H90M98 52H106" fill="none" stroke={PAL.white} strokeWidth="2.4" />
      <path d="M24 108L38.9 62M45.3 42L55 12M96 108L81.1 62M74.7 42L65 12M10 42H45.3M74.7 42H110M10 62H38.9M81.1 62H110" fill="none" stroke={PAL.steel} strokeWidth="2" />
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
