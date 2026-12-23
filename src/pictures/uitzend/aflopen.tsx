import type { JSX } from 'react';
import { Move, PAL, Shade } from '../kit';

export default {
  // "aflopen": to end, to run out (a contract) — a contract sheet, and under it its time as a long bar: the
  // blue fill has run all the way along to a red end line, and there it stops. On the intro card the
  // marker runs along the bar to the red line, once (it happens once: the contract runs out).
  'w.aflopen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The contract */}
      <rect x="11" y="17" width="58" height="80" rx="3" fill={PAL.mist} />
      <Shade color={PAL.paperShade} opacity={1} at={[72, 54, 9, 60]}>
        <rect x="11" y="13" width="58" height="80" rx="3" fill={PAL.paper} />
      </Shade>
      <path d="M20 26H46M20 37H58M20 47H58M20 57H48" stroke={PAL.line} strokeWidth="3" />
      <path d="M21 78c3 -9 6 -10 7 -4s-3 7 2 4 5 -7 8 -4 3 4 7 0" fill="none" stroke={PAL.navy} strokeWidth="2.4" />
      {/* The hourglass: the last sand runs down */}
      <path d="M62 44H100Q100 62 86 73Q100 84 100 102H62Q62 84 76 73Q62 62 62 44Z" fill={PAL.ice} />
      <path d="M74.6 62H87.4Q85 68 81 72Q77 68 74.6 62Z" fill={PAL.yellow} />
      <Move kind="slow" dy={-14} once><path d="M81 72V92" stroke={PAL.yellow} strokeWidth="2.6" /></Move>
      <path d="M64 100Q66 88 81 83Q96 88 98 100Z" fill={PAL.yellow} />
      <path d="M81 83Q96 88 98 100H86Q90 90 81 83Z" fill={PAL.yellowShade} />
      <path d="M58 42H104M58 104H104" stroke={PAL.wood} strokeWidth="8" />
      <path d="M58 45H104M58 107H104" stroke={PAL.woodShade} strokeWidth="2.6" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
