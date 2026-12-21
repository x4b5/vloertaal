import type { JSX } from 'react';
import { Box, Ground, PAL, Shade, Shine } from '../kit';

/** A wooden pallet seen from the front, `w` wide, standing on y + 12 (as in ../group50.tsx). */
function PalletFront({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <g>
      <rect x={x} y={y + 3} width={w} height="6" fill={PAL.brown} opacity=".85" />
      <rect x={x} y={y} width={w} height="4" rx="1.5" fill={PAL.card} />
      {[x, x + w / 2 - 3.5, x + w - 7].map((bx) => <rect key={bx} x={bx} y={y + 3} width="7" height="6" fill={PAL.cardShade} />)}
      <rect x={x} y={y + 8} width={w} height="4" rx="1.5" fill={PAL.card} />
    </g>
  );
}

/**
 * The pallet truck of "de pompwagen" (../group50.tsx), standing still, turned to face right (the
 * handle in front), scaled by `s`: its left edge at x, its floor at y.
 */
function PalletTruck({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x + 112 * s} ${y - 106 * s}) scale(${-s} ${s})`}>
      <Ground cx={62} cy={106} rx={50} ry={4} />
      <Box x={52} y={42} w={40} h={36} depth={12} />
      <PalletFront x={42} y={78} w={66} />
      <rect x="30" y="91" width="80" height="6" rx="2.5" fill={PAL.steel} />
      <circle cx="101" cy="101" r="4.500" fill={PAL.slateDark} />
      <path d="M28 68L19 28" stroke={PAL.slate} strokeWidth="5.5" strokeLinecap="round" />
      <ellipse cx="17" cy="21" rx="8" ry="6.500" fill="none" stroke={PAL.slate} strokeWidth="5" transform="rotate(-12 17 21)" />
      <Shade color={PAL.orangeShade} opacity={1} at={[40, 82, 8, 24]}>
        <rect x="18" y="64" width="20" height="34" rx="5" fill={PAL.orange} />
      </Shade>
      <Shine d="M23 70V84" color={PAL.yellowShine} opacity={0.6} width={3} />
      <circle cx="28" cy="98" r="8.500" fill={PAL.slateDark} />
      <circle cx="28" cy="98" r="3.500" fill={PAL.mist} />
    </g>
  );
}

export default {
  // "sneller": faster (from snel: fast) — the template of "zwaarder" and "langer" (two of the same
  // thing, one difference): two pallet trucks of "de pompwagen" in two lanes. The top one stands
  // back; the bottom one is further on, with the speed lines of "snel" behind it, in the yellow
  // glow of "what is meant". A memory picture ('hook').
  'w.sneller': () => (
    <g>
      <ellipse cx={84} cy={82} rx={34} ry={28} fill={PAL.yellowLight} opacity=".85" />
      <PalletTruck x={8} y={52} s={0.5} />
      <path d="M18 74H44M10 84H40M20 94H46" stroke={PAL.line} strokeWidth="4.4" strokeLinecap="round" />
      <PalletTruck x={60} y={106} s={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
