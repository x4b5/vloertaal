import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

/**
 * A crossroads seen in perspective (shared look with "linksaf" and "rechtsaf"): the road ahead
 * narrows to the top, a cross road runs from side to side; light grey with darker kerb lines, so
 * it reads as a road or a corridor, not as a plus sign.
 */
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
