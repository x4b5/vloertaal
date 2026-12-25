import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { PAL, r1 } from '../kit';

/** The tick marks round the speedometer: from the bottom left round over the top to the bottom right. */
const ticks = Array.from({ length: 9 }, (_, i) => {
  const a = ((-225 + i * 33.75) * Math.PI) / 180;
  return `M${r1(60 + Math.cos(a) * 25)} ${r1(58 + Math.sin(a) * 25)}L${r1(60 + Math.cos(a) * 31)} ${r1(58 + Math.sin(a) * 31)}`;
}).join('');

export default {
  // "de kilometerstand": the mileage — a car's dashboard: the round speedometer (tick marks, an orange
  // needle) and in it the odometer, a row of six white counter wheels in a dark window, with a blue
  // arrow pointing at it. The counter wheels carry no digits (docs/tekenstijl.md: no digits outside the
  // three cases there).
  'w.kilometerstand': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The dashboard */}
      <path d="M4 34Q4 22 16 20H104Q116 22 116 34V104H4Z" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.6" />
      {/* The speedometer */}
      <circle cx="60" cy="58" r="38" fill={PAL.steelDark} />
      <circle cx="60" cy="58" r="34" fill={PAL.slateDark} />
      <path d={ticks} stroke={PAL.white} strokeWidth="2.6" />
      <path d="M60 58L38 44" stroke={PAL.orange} strokeWidth="3.6" />
      <circle cx="60" cy="58" r="4" fill={PAL.steel} />
      {/* The odometer: six counter wheels in a window */}
      <rect x="36" y="70" width="48" height="16" rx="2" fill="#111820" stroke={PAL.steel} strokeWidth="1.6" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <rect x={38.5 + i * 7.5} y="72.5" width="6" height="11" rx="1" fill={PAL.white} />
          <path d={`M${39.5 + i * 7.5} 78H${43.5 + i * 7.5}`} stroke={PAL.line} strokeWidth="1.2" />
        </g>
      ))}
      <Arrow from={[98, 112]} to={[84, 92]} color={PAL.sky} width={6} head={11} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
