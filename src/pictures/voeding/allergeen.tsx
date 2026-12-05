import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

/** A peanut in its shell, centred on (x, y), lying a little turned: two round halves with a waist. */
const peanut = (x: number, y: number) => (
  <g transform={`translate(${x} ${y}) rotate(-30)`}>
    <Shade color={PAL.clayShade} opacity={1} at={[14, 6, 6, 14]}>
      <path d="M-20 0A11 11 0 0 1 -4 -9Q0 -7 4 -9A11 11 0 1 1 4 9Q0 7 -4 9A11 11 0 0 1 -20 0Z" fill={PAL.clay} />
    </Shade>
    <path d="M-14 -4H-8M-15 3H-9M6 -4H12M5 3H11" stroke={PAL.clayShade} strokeWidth="1.6" strokeLinecap="round" />
    <path d="M-2 -6V6" stroke={PAL.clayShade} strokeWidth="1.6" strokeLinecap="round" />
  </g>
);

export default {
  // "het allergeen": the allergen (a food that makes some people very ill: nuts, wheat, milk...) — a plate of
  // food on the left; on the right a big peanut under a red no-sign: this one must not be in it.
  'w.allergeen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={50} ry={4} />
      {/* The plate of food */}
      <ellipse cx="34" cy="90" rx="26" ry="9" fill={PAL.paperShade} />
      <ellipse cx="34" cy="88" rx="26" ry="9" fill={PAL.white} />
      <ellipse cx="28" cy="84" rx="10" ry="5" fill={PAL.wood} />
      <circle cx="42" cy="85" r="4.4" fill={PAL.yellow} />
      <circle cx="47" cy="89" r="3.6" fill={PAL.yellowShade} />
      <path d="M22 91L32 89" stroke={PAL.leaf} strokeWidth="3.6" />
      {/* The peanut under the no-sign */}
      {peanut(76, 46)}
      <circle cx="76" cy="46" r="27" fill="none" stroke={PAL.red} strokeWidth="7" />
      <path d="M57 27L95 65" stroke={PAL.red} strokeWidth="7" />
      <Shine d="M58 36A22 22 0 0 1 66 26" width={2.4} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
