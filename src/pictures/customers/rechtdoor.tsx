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
      <path d="M10 42H43.7L52 14H68L76.3 42H110V62H82.3L96 108H24L37.7 62H10Z" fill={PAL.mist} />
      <path d="M10 62H37.7L36.5 66H10ZM82.3 62H110V66H83.5Z" fill={PAL.line} />
      <path d="M24 108L37.7 62M43.7 42L52 14M96 108L82.3 62M76.3 42L68 14M10 42H43.7M76.3 42H110M10 62H37.7M82.3 62H110" fill="none" stroke={PAL.steel} strokeWidth="2" />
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
