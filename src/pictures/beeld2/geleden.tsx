import type { JSX, ReactNode } from 'react';
import { PAL } from '../kit';
import { Clock } from '../kitMeer';

/** The time line of the Tijd family (groupAbstract.tsx, kept identical): past left, future right;
 *  a clock stands on "now" (x 58). */
const NOW = 58;
const LINE = 86;
function TimeLine({ children }: { children?: ReactNode }) {
  return (
    <g>
      <rect x={8} y={LINE - 4} width={98} height={8} rx={4} fill={PAL.line} />
      <path d={`M100 ${LINE - 12}L116 ${LINE}L100 ${LINE + 12}Z`} fill={PAL.line} stroke={PAL.line} strokeWidth="3" strokeLinejoin="round" />
      <path d={[20, 39, 77, 96].map((x) => `M${x} ${LINE + 8}V${LINE + 14}`).join('')} stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
      {children}
      <path d={`M${NOW} 56V${LINE}`} stroke={PAL.steelDark} strokeWidth="3.4" strokeLinecap="round" />
      <Clock cx={NOW} cy={38} r={19} hour={10} minute={10} />
      <circle cx={NOW} cy={LINE} r={7} fill={PAL.yellow} stroke={PAL.white} strokeWidth="3" />
    </g>
  );
}

const THEN = 22;

export default {
  // "geleden": ago — the time line of "al" and "nu": the thing (the orange dot) lies behind now, on
  // the left, and the stretch from it up to now is marked, a light orange band with a bracket over
  // it: the time that has passed since. A memory picture ('hook').
  'w.geleden': () => (
    <TimeLine>
      <rect x={THEN} y={LINE - 9} width={NOW - THEN} height={18} rx={3} fill={PAL.orangeLight} opacity=".55" />
      <path d={`M${THEN} ${LINE - 16}V${LINE - 22}H${NOW - 6}V${LINE - 16}`} fill="none" stroke={PAL.orange} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={THEN} cy={LINE} r={9} fill={PAL.orange} stroke={PAL.white} strokeWidth="3" />
    </TimeLine>
  ),
} as Record<string, () => JSX.Element>;
