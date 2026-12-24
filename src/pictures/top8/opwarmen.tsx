import type { JSX } from 'react';
import { Bust } from '../bust';
import { Move, PAL, Shade } from '../kit';

/** A rising curl of steam (a wavy line) from (x, y) upwards. */
const steam = (x: number, y: number) => `M${x} ${y}q-4 -4 0 -8t0 -8t0 -8`;

const MUG = (
  <g>
    <Shade color={PAL.orangeShade} opacity={1} at={[89, 102, 5, 14]}>
      <rect x="67" y="87" width="22" height="24" rx="4" fill={PAL.orange} />
    </Shade>
    <ellipse cx="78" cy="87.6" rx="10" ry="2.4" fill={PAL.brown} />
  </g>
);

export default {
  // "opwarmen": to warm up (in a warm place, after working in the cold) — Jada in her thick navy thermal
  // jacket and a red knitted hat holds a hot drink in both hands, steam rising from it, in the warm
  // break room; behind her a window white with frost: outside it is freezing. On the intro card the steam
  // keeps rising: it dissolves as it rises, then comes again (the owner, 30 November 2026).
  'w.opwarmen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The frosted window behind her */}
      <rect x="10" y="12" width="46" height="46" rx="3" fill={PAL.mist} />
      <rect x="14" y="16" width="38" height="38" rx="1.6" fill={PAL.ice} />
      <path d="M14 22Q22 18 26 16H14ZM52 48Q44 52 40 54H52ZM14 54Q18 46 24 54Z" fill={PAL.white} opacity=".9" />
      <path d="M33 16V54M14 35H52" stroke={PAL.mist} strokeWidth="3" />
      <path d="M23 25V33M19 29H27M20.2 26.2L25.8 31.8M25.8 26.2L20.2 31.8" stroke={PAL.white} strokeWidth="1.6" />
      {/* Jada in her thermal jacket, the warm mug between both hands, the arms from her shoulders */}
      <Bust who="jada" x={62} y={122} scale={0.76} expr="pleased" bare trui={[PAL.navyLight, PAL.navy]} reach={[
        { side: 'l', pose: 'side', x: 63, y: 111, rotate: 12, scale: 0.5, elbow: [44, 124], hold: MUG, keep: true },
        { side: 'r', pose: 'side', x: 93, y: 111, rotate: -12, scale: 0.5, mirror: true, elbow: [100, 124] },
      ]} />
      <g transform="translate(62 90) scale(1.16) translate(-70 -76)">
      {/* The knitted hat */}
      <path d="M53 40Q53 18 70 18Q87 18 87 40Z" fill={PAL.red} />
      <path d="M77 20Q87 24 87 40H78Z" fill={PAL.redShade} />
      <rect x="51" y="36" width="38" height="8" rx="3.5" fill={PAL.redShade} />
      <path d="M58 37V43M64 37V43M70 37V43M76 37V43M82 37V43" stroke={PAL.red} strokeWidth="1.6" />
      <circle cx="70" cy="16" r="5" fill={PAL.redLight} />
      </g>
      {/* The steam from the drink */}
      <Move kind="rise" dy={14}>
        <path d={`${steam(88, 82)}${steam(97, 80)}`} fill="none" stroke={PAL.line} strokeWidth="3" />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
