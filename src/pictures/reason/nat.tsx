import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';

/** A falling drop of water, its tip up, its round bottom at (x, y). */
const drop = (x: number, y: number, s: number) =>
  `M${x} ${y - 16 * s}C${x + 3 * s} ${y - 10 * s} ${x + 7 * s} ${y - 6 * s} ${x + 7 * s} ${y - 2 * s}A${7 * s} ${7 * s} 0 0 1 ${x - 7 * s} ${y - 2 * s}C${x - 7 * s} ${y - 6 * s} ${x - 3 * s} ${y - 10 * s} ${x} ${y - 16 * s}Z`;

export default {
  // "nat": wet — a wet floor: a big puddle with drops falling into it and rings where they land, and
  // beside it the yellow wet-floor stand with the slipping figure on it (no text).
  'w.nat': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The puddle and its rings */}
      <path d="M10 98Q10 90 26 90Q34 86 48 88Q62 86 70 92Q80 94 78 100Q76 106 58 106H22Q10 106 10 98Z" fill={PAL.ice} />
      <path d="M48 96Q70 96 76 100Q74 105 58 105.4H40Q40 100 48 96Z" fill={PAL.sky} opacity=".3" />
      <ellipse cx="34" cy="97" rx="9" ry="2.6" fill="none" stroke={PAL.sky} strokeWidth="1.8" />
      <ellipse cx="58" cy="99" rx="6.4" ry="2" fill="none" stroke={PAL.sky} strokeWidth="1.8" />
      <Shine d="M18 95Q22 92.4 28 92.6" width={2.4} opacity={0.9} />
      {/* The drops */}
      {([[34, 74, 1.05], [58, 58, 0.85], [22, 46, 0.75], [48, 32, 0.7]] as const).map(([x, y, s]) => (
        <g key={x}>
          <Shade color={PAL.skyShade} opacity={1} at={[x + 7 * s, y - 2 * s, 5 * s, 10 * s]}>
            <path d={drop(x, y, s)} fill={PAL.sky} />
          </Shade>
          <path d={`M${x - 3.6 * s} ${y - 4 * s}Q${x - 3.4 * s} ${y - 7 * s} ${x - 1.4 * s} ${y - 9 * s}`} fill="none" stroke={PAL.white} strokeWidth={2} opacity={0.7} />
        </g>
      ))}
      {/* The wet-floor stand: the back leg, the front panel, the handle */}
      <path d="M94 28L110 104H104L91 34Z" fill={PAL.yellowShade} />
      <path d="M85 28H95L110 102Q110.4 104 108.4 104H71.6Q69.6 104 70 102Z" fill={PAL.yellow} />
      <path d="M95 28L110 102Q110.4 104 108.4 104H102Z" fill={PAL.yellowShade} opacity=".55" />
      <rect x="86" y="22" width="8" height="7" rx="1.4" fill={PAL.yellowShade} />
      {/* On it, the slipping figure on a wavy floor */}
      <g stroke={PAL.ink} fill="none">
        <path d="M87 60L91 74" strokeWidth="4.4" />
        <path d="M88 63L81 57M88 63L96 58" strokeWidth="3.4" />
        <path d="M91 74L99.6 75.4L102 82M91 74L83 79L78.4 76" strokeWidth="3.6" />
        <path d="M76 90Q80 87 84 90T92 90T100 90" strokeWidth="2.6" />
      </g>
      <circle cx="84.6" cy="52.4" r="3.8" fill={PAL.ink} />
      <Shine d="M84.4 33L74 96" color={PAL.yellowShine} width={2.6} opacity={0.75} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
