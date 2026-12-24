import type { JSX } from 'react';
import { PAL, Shade } from '../kit';
import { Bust } from '../bust';

/** A coffee mug seen from the side, the handle on the right, its bottom centred on (x, y). */
function Mug({ x, y, s = 1, color = PAL.red, shade = PAL.redShade, steam = true }: { x: number; y: number; s?: number; color?: string; shade?: string; steam?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M9 -17Q17 -17 16 -10Q15 -4 8 -5" fill="none" stroke={shade} strokeWidth="3.6" strokeLinecap="round" />
      <Shade color={shade} opacity={1} at={[12, -10, 5, 22]}>
        <path d="M-10 -22H10V-3Q10 0 7 0H-7Q-10 0 -10 -3Z" fill={color} />
      </Shade>
      <ellipse cx="0" cy="-22" rx="10" ry="2.6" fill={PAL.brown} />
      {steam && <path d="M-4 -28Q-7 -32 -4 -36M3 -29Q0 -33 3 -37" fill="none" stroke={PAL.line} strokeWidth="2" strokeLinecap="round" opacity=".8" />}
    </g>
  );
}

export default {
  // "gezellig": cosy, nice together — Jada and Bram sit close together at the break table under a warm
  // lamp, a mug of coffee each and a plate of biscuits between them, and laugh together.
  'w.gezellig': () => (
    <g>
      {/* The lamp over the table and its warm glow */}
      <path d="M60 6V14" stroke={PAL.steelDark} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="60" cy="27" rx="13" ry="8" fill={PAL.yellowLight} opacity=".45" />
      <path d="M48 24Q48 12 60 12Q72 12 72 24Z" fill={PAL.clay} />
      <path d="M64 13Q72 15 72 24H66Q66 17 64 13Z" fill={PAL.clayShade} />
      <ellipse cx="60" cy="25" rx="7" ry="3.4" fill={PAL.yellowShine} />
      <Bust who="jada" x={35} y={107} scale={0.64} expr="joy" squint tilt={8} bold />
      <Bust who="bram" bare trui={[PAL.blue, PAL.blueShade]} x={85} y={107} scale={0.64} expr="joy" squint tilt={-8} flip bold />
      {/* The break table, its top and its front */}
      <path d="M4 98L9 90H111L116 98Z" fill={PAL.wood} />
      <rect x="4" y="98" width="112" height="9" rx="1.4" fill={PAL.woodShade} />
      <path d="M12 107V114M108 107V114" stroke={PAL.woodShade} strokeWidth="5" />
      <Mug x={24} y={95} s={0.8} color={PAL.sky} shade={PAL.skyShade} />
      {/* No steam on Bram's mug: it rose over his chin and read as stubble or whiskers */}
      <Mug x={92} y={95} s={0.8} steam={false} />
      {/* The plate of biscuits */}
      <ellipse cx="60" cy="95" rx="15" ry="3.6" fill={PAL.steel} />
      <ellipse cx="60" cy="93.6" rx="15" ry="3.6" fill={PAL.white} />
      <ellipse cx="54" cy="91" rx="6" ry="2.6" fill={PAL.cardShade} />
      <ellipse cx="54" cy="90" rx="6" ry="2.6" fill={PAL.card} />
      <ellipse cx="65" cy="91" rx="6" ry="2.6" fill={PAL.cardShade} />
      <ellipse cx="65" cy="90" rx="6" ry="2.6" fill={PAL.card} />
      <ellipse cx="60" cy="87.6" rx="6" ry="2.6" fill={PAL.cardShade} />
      <ellipse cx="60" cy="86.6" rx="6" ry="2.6" fill={PAL.cardLight} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
