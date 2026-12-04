import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';
import { Boot } from '../gear';

export default {
  // "de overschoen": a shoe cover — the work boot of the gear (side view, toe right) with a loose
  // light-blue plastic cover pulled over the foot and the sole, gathered by an elastic edge round
  // the ankle; the boot's collar and laces stick out above it.
  'w.overschoen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={50} ry={4} />
      <g transform="translate(2 4) scale(0.96)">
        <Boot />
        {/* The cover: loose plastic round the foot and under the sole */}
        <path d="M14 52Q30 47 58 50Q60 63 70 64.5L86 66.6Q104 69.6 106 86L107 97Q107 103 101 103H18Q11 103 11.4 96L12.6 58Q12.8 53.6 14 52Z" fill={PAL.blueLight} opacity=".93" />
        {/* Its shade side and a few creases */}
        <path d="M92 68.6Q104 72.6 106 86L107 97Q107 103 101 103H90Q97 86 92 68.6Z" fill={PAL.sky} opacity=".55" />
        <path d="M30 60Q34 76 30 92M46 58Q52 72 48 90M66 70Q74 80 70 94M84 74Q88 84 86 96" fill="none" stroke={PAL.sky} strokeWidth="1.8" opacity=".9" />
        {/* The elastic edge, gathered in little folds */}
        <path d="M12.6 52.4Q16 48.6 19.4 51.4Q22.8 47.6 26.2 50.6Q29.6 47 33 50.2Q36.4 46.8 39.8 50.2Q43.2 47 46.6 50.4Q50 47.4 53.4 50.8Q56.6 48.4 59 51.6" fill="none" stroke={PAL.skyShade} strokeWidth="4.4" />
        <Shine d="M18 64V86" width={3.2} opacity={0.55} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
