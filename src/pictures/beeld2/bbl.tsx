import type { JSX } from 'react';
import { PAL } from '../kit';
import { HardHat } from '../gear';
import group25 from '../group25';

/** The calendar sheet of the week strip (group27): white paper with a depth edge, a red top band and two rings. */
function Sheet({ y, h }: { y: number; h: number }) {
  return (
    <g>
      <rect x="8" y={y + 4} width="104" height={h} rx="9" fill={PAL.paperShade} />
      <rect x="8" y={y} width="104" height={h} rx="9" fill={PAL.white} />
      <path d={`M8 ${y + 9}A9 9 0 0 1 17 ${y}H103A9 9 0 0 1 112 ${y + 9}V${y + 12}H8Z`} fill={PAL.red} />
      <path d={`M80 ${y}H103A9 9 0 0 1 112 ${y + 9}V${y + 12}H80Z`} fill={PAL.redShade} opacity=".6" />
      <rect x="29" y={y - 6} width="6" height="13" rx="3" fill={PAL.slate} />
      <rect x="85" y={y - 6} width="6" height="13" rx="3" fill={PAL.slate} />
    </g>
  );
}

/** Five working days, Monday to Friday, as big cells. */
const X0 = 12;
const CW = 18;
const STEP = 19.5;
const TOP = 44;
const H = 40;
const SCHOOL = 4;

export default {
  // "de bbl": you work at a company and go to school about one day a week — the week strip of "de
  // week" (group27), now only the five working days: four with the hard hat (at work), one with the
  // school of "de school" (group25). A memory picture ('hook'): the gloss says what it means.
  'w.bbl': () => (
    <g>
      <Sheet y={26} h={68} />
      {[0, 1, 2, 3, 4].map((i) => {
        const x = X0 + i * STEP;
        const mid = x + CW / 2;
        const school = i === SCHOOL;
        return (
          <g key={i}>
            <rect x={x} y={TOP} width={CW} height={H} rx="2.5" fill={school ? PAL.clayLight : PAL.skyShade} />
            <rect x={x} y={TOP} width={CW} height={H - 3} rx="2.5" fill={school ? '#f6dccb' : PAL.sky} />
            {school ? (
              <g transform={`translate(${mid - 60 * 0.17} ${TOP + H / 2 - 60 * 0.17 - 1}) scale(0.17)`}>{group25['w.school']()}</g>
            ) : (
              <HardHat x={mid} y={TOP + H / 2 + 4} s={0.175} worn />
            )}
          </g>
        );
      })}
    </g>
  ),
} as Record<string, () => JSX.Element>;
