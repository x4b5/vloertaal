import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';

export default {
  // "de plas": the puddle — a blue puddle with a light shine on a grey floor, one drop falling into it
  // and the rings it makes. Only the puddle: no warning sign (other pictures have that).
  'w.plas': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The grey floor, with the seams of its tiles */}
      <ellipse cx="60" cy="80" rx="54" ry="26" fill={PAL.mist} />
      <path d="M8 68Q60 61 112 68M30 56L18 104M84 55L98 104" fill="none" stroke={PAL.silverShade} strokeWidth="1.6" />
      {/* The puddle: an uneven pool, darker along its lower right */}
      <Shade color={PAL.skyShade} opacity={1} at={[94, 100, 44, 13]}>
        <path d="M14 78C12 69 25 62 38 64C47 59 63 58 74 62C88 59 104 66 104 76C107 86 96 94 82 93C71 99 50 99 39 95C25 97 15 89 14 78Z" fill={PAL.sky} />
      </Shade>
      {/* The rings where the drop lands */}
      <ellipse cx="62" cy="77" rx="17" ry="5.4" fill="none" stroke={PAL.ice} strokeWidth="2.2" />
      <ellipse cx="62" cy="77" rx="7.6" ry="2.4" fill="none" stroke={PAL.ice} strokeWidth="2.2" />
      {/* The shine on the water */}
      <Shine d="M24 74Q31 68 42 68" width={3.6} opacity={0.8} />
      {/* The falling drop */}
      <path d="M62 16C57 26 53 31 53 37A9 9 0 0 0 71 37C71 31 67 26 62 16Z" fill={PAL.sky} />
      <path d="M65.6 31.6Q68 34.6 67.4 38.6" fill="none" stroke={PAL.ice} strokeWidth="2" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
