import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';
import { Car } from './parts';

export default {
  // "het waarschuwingsbord": the warning sign — the yellow high-voltage triangle of "hoogspanning" (a
  // black edge and a black bolt) on a stand on the floor, in front of an electric car with its orange
  // high-voltage cable along the underside: the sign put out by the car before work on it.
  'w.waarschuwingsbord': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={56} cy={104} rx={52} ry={4} />
      <g transform="translate(46 94) scale(0.86)">
        <Car hv />
      </g>
      {/* The stand: a post and two feet */}
      <path d="M85 64V100" stroke={PAL.steelDark} strokeWidth="4" />
      <path d="M74 104L85 98L96 104" fill="none" stroke={PAL.steelDark} strokeWidth="4" />
      {/* The sign (the triangle of "hoogspanning", at 0.56) */}
      <g transform="translate(51.4 8) scale(0.56)">
        <path d="M60 18L105 98H15Z" fill={PAL.yellowDark} stroke={PAL.yellowDark} strokeWidth="17" transform="translate(0 3.5)" />
        <path d="M60 18L105 98H15Z" fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="17" />
        <path d="M60 18L105 98H15Z" fill={PAL.ink} stroke={PAL.ink} strokeWidth="10" />
        <path d="M60 32L94 93H26Z" fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="5" />
        <path d="M77 62L94 93H60Z" fill={PAL.yellowShade} opacity=".55" />
        <path d="M66 46L54 66H64L55 80" fill="none" stroke={PAL.ink} strokeWidth="6" />
        <path d="M49 76L54 88L61 77Z" fill={PAL.ink} stroke={PAL.ink} strokeWidth="2" />
        <Shine d="M46 44L36 62" color={PAL.yellowShine} width={5} opacity={0.9} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
