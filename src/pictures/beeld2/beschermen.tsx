import type { JSX } from 'react';
import { Motion, PAL, Shine } from '../kit';
import { Bust } from '../bust';

/** A claw hammer, its head at (x, y), the handle hanging down, turned by `rotate`. */
function Hammer({ x, y, rotate = 0, s = 1 }: { x: number; y: number; rotate?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      <rect x="-3.5" y="2" width="7" height="34" rx="1.6" fill={PAL.wood} />
      <rect x="-3.5" y="22" width="7" height="14" rx="1.6" fill={PAL.ink} />
      <rect x="0.5" y="2" width="3" height="20" fill={PAL.woodShade} />
      <path d="M-14 -5H6Q16 -4 20 4Q14 1 6 4H-14Z" fill={PAL.steel} />
      <rect x="-17" y="-6" width="6" height="11" rx="1.4" fill={PAL.slate} />
      <Shine d="M-9 -2H3" width={1.8} opacity={0.7} />
    </g>
  );
}

export default {
  // "beschermen": to protect — a hammer falls on Bram's hard hat and bounces off it: short grey
  // lines where it hits, a curved arrow up and away. Bram stays calm under his helmet. A memory
  // picture ('hook'), one family with "voorkomen" and "de veiligheid" (the same Bram, the same place).
  'w.beschermen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Bust who="bram" x={74} y={128} scale={0.7} expr="pleased" bold />
      {/* The hammer bounces off the top of the hard hat: short grey lines where it hits */}
      <Motion x={62} y={44} dir={-140} spread={100} n={3} len={7} gap={8} color={PAL.line} width={3.2} />
      <Hammer x={40} y={26} rotate={-58} s={1.15} />
      <path d="M22 50Q16 40 18 28" fill="none" stroke={PAL.line} strokeWidth="3" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
