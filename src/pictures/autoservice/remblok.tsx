import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { PAL, Shine } from '../kit';

/** The brake pad: the steel backing plate with its ears and the dark friction block, curved like the disc's rim. */
const pad = (
  <g strokeLinejoin="round">
    <path d="M-20 -6Q0 -12 20 -6L22 2Q0 -4 -22 2Z" fill={PAL.mist} stroke={PAL.mist} strokeWidth="1.2" />
    <path d="M-16 0Q0 -5 16 0L16 12Q0 8 -16 12Z" fill={PAL.slate} stroke={PAL.steel} strokeWidth="1.6" paintOrder="stroke" />
    <path d="M0 -3V9" stroke={PAL.slateDark} strokeWidth="2" strokeLinecap="round" />
  </g>
);

export default {
  // "het remblok": the brake pad — the brake disc of a car wheel seen from the side, with the red brake
  // calliper clamped over its top edge; one brake pad has come out of the calliper (an arrow shows where it
  // goes in), big and clear: a steel backing plate with a dark friction block.
  'w.remblok': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The disc with its hub and wheel studs */}
      <circle cx="54" cy="70" r="38" fill={PAL.steel} />
      <circle cx="54" cy="70" r="30" fill={PAL.mist} />
      <circle cx="54" cy="70" r="15" fill={PAL.steel} />
      <circle cx="54" cy="70" r="7" fill={PAL.steelDark} />
      {[0, 72, 144, 216, 288].map((a) => {
        const r = (a * Math.PI) / 180;
        return <circle key={a} cx={54 + 11 * Math.cos(r)} cy={70 + 11 * Math.sin(r)} r="2" fill={PAL.slate} />;
      })}
      <Shine d="M30 54Q36 44 46 40" width={3} opacity={0.8} />
      {/* The calliper over the top edge */}
      <path d="M30 28Q54 18 78 28L80 46Q54 38 28 46Z" fill={PAL.red} />
      <path d="M30 28Q54 18 78 28L79 34Q54 26 29 34Z" fill={PAL.redShade} />
      {/* The pad, out of the calliper */}
      <g transform="translate(100 80) rotate(76) scale(1.35)">{pad}</g>
      <Arrow from={[100, 58]} to={[84, 40]} color={PAL.sky} width={5} head={9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
