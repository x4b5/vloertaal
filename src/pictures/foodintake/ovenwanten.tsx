import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

/**
 * One oven mitt, wrist at (x, y), fingers up turned by `rot`: a thick quilted mitten (one pocket for
 * the four fingers, a thumb apart) in terracotta, its quilting in the shade colour, a long pale cuff
 * and a hanging loop. `mirror` puts the thumb on the right (the other mitt of the pair).
 */
function Mitt({ x, y, rot = 0, mirror = false }: { x: number; y: number; rot?: number; mirror?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${mirror ? -1 : 1} 1)`}>
      <Shade color={PAL.clayShade} opacity={1} at={[18, -30, 9, 40]}>
        <path d="M-14 0L-15 -46Q-15 -62 0 -62Q15 -62 15 -46L14 0Z" fill={PAL.clay} />
      </Shade>
      {/* The thumb */}
      <path d="M-13 -14Q-22 -14 -26 -26Q-29 -34 -24 -37Q-19 -39 -15 -32L-14 -26Z" fill={PAL.clay} />
      <path d="M-14 -16Q-19 -18 -22 -26" fill="none" stroke={PAL.clayShade} strokeWidth="1.8" strokeLinecap="round" />
      {/* The quilting */}
      <path d="M-14 -8L4 -48M-6 -2L14 -44M6 -2L14 -20M-15 -26L-4 -54M-14 -44L-6 -58" stroke={PAL.clayShade} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M-14 -40L10 -2M-14 -16L-6 -2M-6 -58L14 -24M8 -60L15 -46" stroke={PAL.clayShade} strokeWidth="1.6" strokeLinecap="round" opacity=".7" />
      <Shine d="M-10 -40Q-10 -54 -2 -57" opacity={0.5} width={3} />
      {/* The long cuff and the loop */}
      <rect x="-16" y="-2" width="32" height="24" rx="2" fill={PAL.paper} />
      <rect x="8" y="-2" width="8" height="24" rx="2" fill={PAL.paperShade} />
      <path d="M-16 2H16" stroke={PAL.mist} strokeWidth="1.6" />
      <path d="M-6 22Q-6 30 0 30Q6 30 6 22" fill="none" stroke={PAL.clayShade} strokeWidth="2.6" />
    </g>
  );
}

export default {
  // "de ovenwanten": the oven gloves — a pair of thick quilted oven mitts (mittens: four fingers in one
  // pocket, the thumb apart) with long cuffs over the wrist and a loop to hang them by; not the five-
  // finger work glove.
  'w.ovenwanten': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={108} rx={46} ry={3.5} />
      <Mitt x={42} y={80} rot={-10} />
      <Mitt x={80} y={82} rot={10} mirror />
    </g>
  ),
} as Record<string, () => JSX.Element>;
