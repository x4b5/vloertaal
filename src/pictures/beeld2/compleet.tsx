import { gereedschapskist } from '../echt/gerei';
import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { PAL } from '../kit';

export default {
  // "compleet": complete (nothing is missing) — an open tool case seen from above: every recess
  // in the foam holds its own tool (hammer, wrench, screwdriver, tape measure, a second
  // screwdriver), and a green tick. The opposite of "ontbreken" (the dashed empty place).
  // A memory picture ('hook').
  'w.compleet': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {gereedschapskist()}
      <Tick x={20} y={26} r={15} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
