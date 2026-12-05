import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';

export default {
  // "de graden": the degrees (°C) — a thermometer: a tall glass tube with a round red bulb at the bottom
  // and the red column in it, standing at one of the many even steps of its scale (each step one
  // degree; every fifth a long one); small at the top right, the degree sign (a ring), drawn as a
  // shape. No digits, no sun or snowflake ("de temperatuur" has those): the steps and the ring.
  'w.graden': () => {
    const ticks = Array.from({ length: 13 }, (_, i) => {
      const y = 20 + i * 5;
      const long = i % 4 === 0;
      return `M66 ${y}H${long ? 80 : 73}`;
    }).join('');
    return (
      <g strokeLinejoin="round">
        {/* The tube and the bulb */}
        <Shade color={PAL.paperShade} opacity={1} at={[66, 60, 6, 50]}>
          <rect x="42" y="10" width="22" height="84" rx="11" fill={PAL.white} />
        </Shade>
        <circle cx="53" cy="94" r="15" fill={PAL.paperShade} />
        <circle cx="52" cy="93" r="14" fill={PAL.white} />
        <rect x="42" y="10" width="22" height="84" rx="11" fill="none" stroke={PAL.mist} strokeWidth="1.6" />
        {/* The red bulb and column */}
        <circle cx="53" cy="94" r="10" fill={PAL.red} />
        <rect x="48.6" y="44" width="8.8" height="50" rx="1.4" fill={PAL.red} />
        <circle cx="50" cy="91" r="3" fill={PAL.redLight} />
        <Shine d="M46 18V36" width={2.8} opacity={0.9} color={PAL.mist} />
        {/* The scale: even steps beside the tube */}
        <path d={ticks} stroke={PAL.steel} strokeWidth="2.6" strokeLinecap="round" />
        {/* The degree sign */}
        <circle cx="94" cy="22" r="9" fill="none" stroke={PAL.sky} strokeWidth="5.6" />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
