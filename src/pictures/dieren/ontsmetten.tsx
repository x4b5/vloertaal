import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

/** The disinfectant: purple, so it does not read as water (PAL.purpleLight, its surface lighter). */
const BATH = PAL.purpleLight;
const BATH_LIGHT = '#c7b3e6';

/**
 * A green rubber boot, side view, toe to the right: the tall shaft with its top band, the foot, the
 * thick dark sole with a heel. (x, y) is the back of the heel on the ground; `s` scales it (36 tall
 * at 1). */
function RubberBoot({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -36H15L16 -14Q16 -10 20 -9L28 -7Q32 -6 32 -2V-1H0Z" fill={PAL.green} />
      <path d="M11 -36H15L16 -14Q16 -10 20 -9L28 -7Q32 -6 32 -2V-1H11Z" fill={PAL.greenShade} opacity=".55" />
      <path d="M-0.6 -37.6H15.6V-32.6H-0.6Z" fill={PAL.greenShade} />
      <path d="M-0.6 -2H32.6V1.4Q32.6 2 32 2H0Q-0.6 2 -0.6 1.4Z" fill={PAL.slateDark} />
      <Shine d="M3.6 -29V-12" width={2.4} opacity={0.5} />
    </g>
  );
}

export default {
  // "ontsmetten": to disinfect — a green rubber boot stands in a foot bath (a shallow dark tray
  // with purple disinfectant up over its foot), and a spray bottle sprays a fan of drops onto the boot.
  'w.ontsmetten': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={56} cy={104} rx={50} ry={4} />
      {/* The tray: the back rim, the liquid, the boot standing in it, the low front */}
      <path d="M8 90L16 76H96L104 90Z" fill={PAL.slate} />
      <path d="M11.4 90L18 78.6H94L100.6 90Z" fill={BATH} />
      <path d="M70 84H86M22 86H28" stroke={BATH_LIGHT} strokeWidth="2" />
      <RubberBoot x={30} y={98} s={1.4} />
      <path d="M24 89Q44 84 76 89" fill="none" stroke={BATH_LIGHT} strokeWidth="2.2" />
      <path d="M8 90H104L102 100Q102 102 100 102H12Q10 102 10 100Z" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.4" paintOrder="stroke" />
      <path d="M88 90H104L102 100Q102 102 100 102H88Z" fill={PAL.slateDark} />
      <path d="M8 90H104" stroke={BATH} strokeWidth="3" />
      {/* The spray bottle, nozzle to the left, and the fan of drops onto the boot */}
      <path d="M86 26H98L102 32V56Q102 60 98 60H86Q82 60 82 56V32Z" fill={PAL.sky} />
      <path d="M94 26H98L102 32V56Q102 60 98 60H94Z" fill={PAL.skyShade} />
      <path d="M84 18H100V26H84Z" fill={PAL.slate} />
      <path d="M84 18H76V23H84Z" fill={PAL.slateDark} />
      <path d="M84 24Q80 30 84 34" fill="none" stroke={PAL.slateDark} strokeWidth="3" />
      <Shine d="M86 36V52" width={2.4} opacity={0.6} />
      <g fill={PAL.purpleLight}>
        <circle cx="70" cy="26" r="2" />
        <circle cx="66" cy="33" r="2.2" />
        <circle cx="72" cy="34" r="1.8" />
        <circle cx="62" cy="40" r="2.4" />
        <circle cx="68" cy="42" r="2" />
        <circle cx="58" cy="48" r="2.4" />
        <circle cx="64" cy="50" r="2" />
        <circle cx="74" cy="40" r="1.6" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
