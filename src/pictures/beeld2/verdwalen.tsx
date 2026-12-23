import type { JSX } from 'react';
import { TRUI } from '../leven/vreemde';
import { Ground, PAL, QuestionMark } from '../kit';
import { Figure } from '../bust';

export default {
  // "verdwalen": to get lost (not find the way) — a visitor
  // stands still; behind him the dashed trail of where he walked goes round in a loop, and a "?" over
  // his head: where am I? A memory picture ('hook').
  'w.verdwalen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={66} cy={105} rx={22} ry={3.4} />
      {/* His trail on the floor: in from the left, round in a loop, to his feet */}
      <path d="M8 100C28 100 50 100 50 84C50 68 20 68 20 84C20 100 44 104 56 102" fill="none" stroke={PAL.sky} strokeWidth="4.4" strokeDasharray="7 6" />
      <Figure who="stranger" x={68} y={105} s={0.96} step={0} emotion="confused" trui={TRUI} />
      <QuestionMark x={97} y={26} size={34} color={PAL.sky} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
