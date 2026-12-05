import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine, limb } from '../kit';

/**
 * The grey tabby cat of the "Dierverzorging" pictures (one shape, copied where it is needed):
 * sitting, seen from the front, upright pointed ears, dark tabby stripes, a light chest, whiskers,
 * the tail along the ground and curled up. In its own units: the ground at y 0 under the middle,
 * about 64 wide with the tail and 72 tall.
 */
const CAT = { fur: PAL.steel, shade: PAL.steelDark, light: PAL.paper, stripe: PAL.slate };

function Cat({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* The tail, along the ground to the right and curled up at its tip, with rings */}
      <path d="M10 -6Q26 -2 30 -10Q32.6 -16 28.6 -22" fill="none" stroke={CAT.fur} strokeWidth="6.4" />
      <path d="M21.2 -6.8L22.2 -3.4M29.6 -14.6L32.8 -13.8" stroke={CAT.stripe} strokeWidth="2" />
      {/* The body: a pear, shaded on the right, its tabby stripes */}
      <Shade color={CAT.shade} opacity={0.75} at={[22, -14, 10, 30]}>
        <path d="M-17 0Q-22 -20 -12 -33Q-7 -39 0 -39Q7 -39 12 -33Q22 -20 17 0Z" fill={CAT.fur} />
      </Shade>
      <path d="M-18.6 -12Q-14 -14 -12.6 -19M-17.6 -21Q-13.6 -23 -12 -27.4M17.8 -12Q13.4 -14 12.4 -19M17 -21Q13 -23 11.6 -27.4" fill="none" stroke={CAT.stripe} strokeWidth="2" />
      {/* The light chest and the front legs */}
      <path d="M-7 -35Q0 -31 7 -35L5 -14Q0 -10 -5 -14Z" fill={CAT.light} />
      <path d={limb([-5.4, -18], [-5.6, -3], 6.6, 6)} fill={CAT.fur} />
      <path d={limb([5.4, -18], [5.6, -3], 6.6, 6)} fill={CAT.fur} />
      <path d="M-10 0Q-10 -4.4 -5.6 -4.4Q-1.2 -4.4 -1.2 0ZM1.2 0Q1.2 -4.4 5.6 -4.4Q10 -4.4 10 0Z" fill={CAT.light} />
      {/* The ears: upright, pointed, pink inside */}
      <path d="M-15.6 -52L-14.4 -71L-3.6 -61.6Z" fill={CAT.fur} />
      <path d="M15.6 -52L14.4 -71L3.6 -61.6Z" fill={CAT.shade} />
      <path d="M-13 -56L-12.6 -66L-7 -61Z" fill={PAL.redLight} />
      <path d="M13 -56L12.6 -66L7 -61Z" fill={PAL.redLight} />
      {/* The head: broad cheeks, the stripes on the forehead */}
      <Shade color={CAT.shade} opacity={0.6} at={[20, -50, 7, 14]}>
        <path d="M-17 -49Q-17 -63 0 -63Q17 -63 17 -49Q17 -38 0 -36.6Q-17 -38 -17 -49Z" fill={CAT.fur} />
      </Shade>
      <path d="M-4.4 -62L-3.6 -56.4M0 -63V-56M4.4 -62L3.6 -56.4" stroke={CAT.stripe} strokeWidth="1.8" />
      <path d="M-7 -44.6Q0 -38 7 -44.6Q6 -38.6 0 -38.2Q-6 -38.6 -7 -44.6Z" fill={CAT.light} />
      {/* The eyes (yellow-green, slit pupils), the pink nose, the mouth, the whiskers */}
      <ellipse cx="-6.4" cy="-50" rx="3.2" ry="2.6" fill={PAL.lime} />
      <ellipse cx="6.4" cy="-50" rx="3.2" ry="2.6" fill={PAL.lime} />
      <path d="M-6.4 -52V-48M6.4 -52V-48" stroke={PAL.ink} strokeWidth="1.6" />
      <path d="M-2.2 -45.4H2.2L0 -43Z" fill={PAL.blush} />
      <path d="M0 -43V-41.4M-2.6 -40.4Q-1 -40 0 -41.4Q1 -40 2.6 -40.4" fill="none" stroke={PAL.ink} strokeWidth="1.2" />
      <path d="M-9 -43.6L-24 -46M-9 -41.4L-23.6 -40M9 -43.6L24 -46M9 -41.4L23.6 -40" stroke={PAL.steelDark} strokeWidth="1.2" />
      <Shine d="M-12 -57Q-9 -61 -4 -62" color={PAL.paper} width={2} opacity={0.7} />
    </g>
  );
}

export default {
  // "de kat": the cat — a grey tabby sitting, seen from the front: upright pointed ears, dark stripes,
  // a light chest, whiskers, the tail curled up beside it.
  'w.kat': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={30} ry={4} />
      <Cat x={60} y={104} s={1.22} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
