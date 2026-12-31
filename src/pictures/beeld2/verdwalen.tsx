import { kruispunt } from '../echt/negentiende';
import type { JSX } from 'react';
import { TRUI } from '../leven/vreemde';
import { QuestionMark, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "verdwalen": to get lost (not find the way) — a visitor
  // stands still; behind him the dashed trail of where he walked goes round in a loop, and a "?" over
  // his head: where am I? A memory picture ('hook').
  'w.verdwalen': () => (
    <g>
      {kruispunt()}
      <Figure who="stranger" x={52} y={108} s={0.92} step={0} emotion="confused" trui={TRUI} />
      <QuestionMark x={24} y={26} size={30} color={PAL.sky} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
