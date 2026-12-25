import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL } from '../kit';
import { Clock } from '../kitMeer';

/** The time line of the Tijd family (groupAbstract.tsx: "nu", "straks", "later"), here one day
 *  long: the day (in the yellow glow of what is meant) from the sun on the left, then the night
 *  (navy) under the moon on the right. */
const LINE = 90;
const NOW = 48;
const NIGHT = 88;

export default {
  // "vandaag nog": still today, before the day is over — the time line of "nu" and "straks", one day
  // long: the sun at its start, the moon over the night at its end. The clock stands on now; the
  // thing (the orange dot) comes a little after now, but still in the day, before the night.
  // A memory picture ('hook').
  'w.vandaagnog': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The day: a glow from the sun to the night */}
      <rect x={10} y={LINE - 13} width={NIGHT - 10} height={26} rx={6} fill={PAL.yellowLight} opacity=".85" />
      <rect x={15} y={LINE - 4} width={NIGHT - 15} height={8} rx={2} fill={PAL.line} />
      {/* The night: the line goes on, dark, under the moon */}
      <rect x={NIGHT} y={LINE - 6} width={110 - NIGHT} height={12} rx={2} fill={PAL.navy} stroke={PAL.navyRim} strokeWidth="2.6" paintOrder="stroke" />
      {/* The sun of the morning, over the start of the day */}
      <path d="M26 39V35M26 73V69M9 56H13M39 56H43M14 44L16.8 46.8M38 44L35.2 46.8M14 68L16.8 65.2M38 68L35.2 65.2" stroke={PAL.yellow} strokeWidth="4" />
      <circle cx={26} cy={56} r={10.5} fill={PAL.yellow} />
      <path d="M26 45.5A10.5 10.5 0 0 1 26 66.5Z" fill={PAL.yellowShade} opacity=".35" />
      {/* The moon of the night: a crescent on a navy disc, over the night */}
      <circle cx={98} cy={54} r={12.5} fill={PAL.navy} stroke={PAL.navyRim} strokeWidth="2.6" paintOrder="stroke" />
      <path d="M100 45A9.2 9.2 0 1 0 104.4 61.6A7.2 7.2 0 1 1 100 45Z" fill={PAL.yellowLight} />
      {/* Now: the clock on its post */}
      <path d={`M${NOW} 46V${LINE}`} stroke={PAL.steelDark} strokeWidth="3.4" />
      <Clock cx={NOW} cy={29} r={17} hour={10} minute={10} />
      <circle cx={NOW} cy={LINE} r={7} fill={PAL.yellow} stroke={PAL.white} strokeWidth="3" />
      {/* The thing: a little later, still today */}
      <CurveArrow from={[55, 77]} to={[67, 78]} bend={8} color={PAL.orange} width={4} head={7.5} />
      <circle cx={73} cy={LINE} r={9} fill={PAL.orange} stroke={PAL.white} strokeWidth="3" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
