import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

/** The tyre: the top of a big tyre at the bottom of the card, its tread blocks and the grooves between. */
const CY = 168;
const R = 76;
const top = (x: number) => CY - Math.sqrt(R * R - (x - 60) ** 2);

export default {
  // "de profielmeter": the tread depth gauge — a yellow pen-like gauge standing upright with its steel
  // pin pushed down into a groove of a tyre (the top of a big tyre at the bottom of the card, its tread
  // blocks and dark grooves); the slider with its scale lines sticks out of the barrel.
  'w.profielmeter': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The tyre */}
      <circle cx="60" cy={CY} r={R + 3} fill={PAL.slateDark} />
      <circle cx="60" cy={CY} r={R} fill={PAL.slate} />
      {/* The grooves */}
      {[24, 42, 60, 78, 96].map((x) => (
        <rect key={x} x={x - 3} y={top(x) - 4} width="6" height="14" rx="1" fill="#1b232a" transform={`rotate(${((x - 60) * 0.75).toFixed(1)} ${x} ${top(x)})`} />
      ))}
      <Shine d="M16 112Q30 96 50 92" width={2.6} opacity={0.3} />
      {/* The pin down in the middle groove */}
      <rect x="58.8" y="80" width="2.4" height="20" fill={PAL.steel} />
      {/* The foot of the gauge on the tread */}
      <rect x="46" y="84" width="28" height="7" rx="1.4" fill={PAL.steelDark} />
      <rect x="46" y="84" width="28" height="3" rx="1" fill={PAL.steel} />
      {/* The barrel */}
      <rect x="51" y="34" width="18" height="52" rx="2" fill={PAL.yellow} />
      <rect x="62" y="34" width="7" height="52" rx="1.6" fill={PAL.yellowShade} />
      <path d="M55 46H60M55 54H60M55 62H60M55 70H60M55 78H60" stroke={PAL.ink} strokeWidth="1.6" />
      {/* The slider sticking out at the top, with its scale */}
      <rect x="55" y="12" width="10" height="24" rx="1.4" fill={PAL.mist} />
      <rect x="61" y="12" width="4" height="24" rx="1" fill={PAL.steel} />
      <path d="M55 18H59M55 24H59M55 30H59" stroke={PAL.steelDark} strokeWidth="1.4" />
      <Shine d="M54 40V58" width={2.4} color={PAL.yellowShine} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
