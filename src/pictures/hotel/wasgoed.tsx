import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

export default {
  // "het wasgoed": the laundry — a grey plastic laundry basket with slots and two handle holes, heaped
  // up with white towels and sheets; one towel with a blue stripe hangs over the front rim.
  'w.wasgoed': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={46} ry={4} />
      {/* The heap of white laundry, above the rim */}
      <Shade color={PAL.paperShade} opacity={1} at={[108, 50, 26, 30]}>
        <path d="M14 58Q10 44 24 40Q26 26 42 28Q50 16 64 22Q78 14 88 26Q104 26 104 40Q112 46 106 58Z" fill={PAL.paper} />
      </Shade>
      {/* The folds of the cloth */}
      <path d="M24 40Q34 44 40 54M42 28Q50 36 50 48M64 22Q66 34 76 40M88 26Q86 38 94 46M30 50Q44 44 56 52" fill="none" stroke={PAL.mist} strokeWidth="2" />
      {/* A sheet corner sticking up at the back */}
      <path d="M70 30L78 12L90 24Z" fill={PAL.paperShade} />
      <path d="M78 12L84 18" stroke={PAL.mist} strokeWidth="1.6" />
      <Shine d="M20 46Q22 42 26 41" width={2.6} opacity={1} />
      {/* The basket: rim, body narrowing to the foot, rows of slots */}
      <Shade color={PAL.steelDark} opacity={0.7} at={[106, 80, 16, 30]}>
        <path d="M10 54H110L101 100Q100 104 96 104H24Q20 104 19 100Z" fill={PAL.steel} />
      </Shade>
      <rect x="8" y="52" width="104" height="9" rx="1.6" fill={PAL.mist} />
      <rect x="94" y="52" width="18" height="9" rx="1.6" fill={PAL.steel} />
      {/* Handle holes in the rim band */}
      <rect x="14" y="54.6" width="12" height="4" rx="1" fill={PAL.steelDark} />
      <rect x="94" y="54.6" width="12" height="4" rx="1" fill={PAL.slate} />
      {/* The slots */}
      <g fill={PAL.steelDark}>
        {[68, 80, 92].map((y, row) =>
          [32, 46, 60, 74, 88].map((x) => <rect key={`${x}-${y}`} x={x - 4.4 + row * 0.6 * Math.sign(60 - x)} y={y} width="8.8" height="6" rx="1" />),
        )}
      </g>
      {/* The striped towel over the front rim */}
      <path d="M26 50H46V80Q46 82 44 82H28Q26 82 26 80Z" fill={PAL.paper} />
      <path d="M40 50H46V80Q46 82 44 82H40Z" fill={PAL.paperShade} />
      <rect x="26" y="70" width="20" height="4" fill={PAL.sky} />
      <rect x="40" y="70" width="6" height="4" fill={PAL.skyShade} />
      <path d="M26 50Q36 46 46 50" fill="none" stroke={PAL.mist} strokeWidth="2" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
