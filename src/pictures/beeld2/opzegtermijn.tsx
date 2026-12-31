import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { PAL } from '../kit';
import opzeggen from './opzeggen';

/** A month sheet (the red top and rings of "de maand", group27; beeld2/permaand.tsx), its weeks as
 *  rows of days joined into one orange bar each (the joined orange days of "achter elkaar"). */
function WorkedMonth({ x, y, w, h, weeks = 4 }: { x: number; y: number; w: number; h: number; weeks?: number }) {
  const cw = (w - 10) / 7;
  const ch = (h - 20) / weeks;
  return (
    <g>
      <rect x={x} y={y + 4} width={w} height={h} rx="4" fill={PAL.paperShade} />
      <rect x={x} y={y} width={w} height={h} rx="4" fill={PAL.white} />
      <path d={`M${x} ${y + 4}A4 4 0 0 1 ${x + 4} ${y}H${x + w - 4}A4 4 0 0 1 ${x + w} ${y + 4}V${y + 12}H${x}Z`} fill={PAL.red} />
      <path d={`M${x + w * 0.7} ${y}H${x + w - 4}A4 4 0 0 1 ${x + w} ${y + 4}V${y + 12}H${x + w * 0.7}Z`} fill={PAL.redShade} opacity=".6" />
      <rect x={x + w * 0.24} y={y - 6} width="5" height="12" rx="1.5" fill={PAL.slate} />
      <rect x={x + w * 0.76 - 5} y={y - 6} width="5" height="12" rx="1.5" fill={PAL.slate} />
      {Array.from({ length: weeks }, (_, r) => (
        <g key={r}>
          <rect x={x + 5} y={y + 16 + r * ch} width={w - 10} height={ch - 2.6} rx="1.2" fill={PAL.orangeShade} />
          <rect x={x + 5} y={y + 16 + r * ch} width={w - 10} height={ch - 4} rx="1.2" fill={PAL.orange} />
          {Array.from({ length: 6 }, (_, i) => (
            <path key={i} d={`M${x + 5 + (i + 1) * cw} ${y + 16 + r * ch + 1}V${y + 16 + r * ch + ch - 5}`} stroke={PAL.orangeLight} strokeWidth="1.2" />
          ))}
        </g>
      ))}
    </g>
  );
}

export default {
  // "de opzegtermijn": the notice period — read from left to right: the contract cut in two of
  // "opzeggen" (you have given notice), then a month sheet whose four weeks are orange bars (the orange
  // of the working hours) with a bracket beside them: these weeks you still work; then the open door at
  // the end; an arrow runs under it all, from left to right. A memory picture ('hook').
  'w.opzegtermijn': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(-4 40) scale(0.38)">{opzeggen['w.opzeggen']()}</g>
      <WorkedMonth x={44} y={34} w={38} h={56} />
      {/* The bracket round the weeks: you still work these */}
      <path d="M85 50H88.6V90H85M88.6 70H91" fill="none" stroke={PAL.steel} strokeWidth="2.6" />
      {/* The door at the end, open, the light outside */}
      <rect x="93" y="38" width="19" height="66" rx="1.6" fill={PAL.slate} />
      <rect x="96.4" y="42" width="12.2" height="62" fill={PAL.ice} />
      <path d="M96.4 42L103.4 45V102L96.4 104Z" fill={PAL.woodShade} />
      <Arrow from={[12, 104]} to={[88, 104]} color={PAL.sky} width={4.4} head={8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
