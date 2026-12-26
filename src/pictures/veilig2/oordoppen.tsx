import type { JSX } from 'react';
import { gehoorBord } from '../echt/borden';
import { PAL } from '../kit';

/**
 * One foam earplug, its middle (x, y), tilted by `turn` degrees: a soft cylinder, a little wider at the
 * top (the end that goes into the ear) than at the bottom, where the cord is fixed in a small stem.
 */
const plug = (x: number, y: number, turn: number) => (
  <g transform={`rotate(${turn} ${x} ${y})`}>
    <path d={`M${x - 9} ${y - 11}Q${x - 9} ${y - 17} ${x} ${y - 17}Q${x + 9} ${y - 17} ${x + 9} ${y - 11}L${x + 7.5} ${y + 12}Q${x + 7.5} ${y + 15} ${x + 4.5} ${y + 15}H${x - 4.5}Q${x - 7.5} ${y + 15} ${x - 7.5} ${y + 12}Z`} fill={PAL.orange} />
    <path d={`M${x + 3} ${y - 15}Q${x + 9} ${y - 15} ${x + 9} ${y - 11}L${x + 7.5} ${y + 12}Q${x + 7.5} ${y + 15} ${x + 4.5} ${y + 15}H${x + 3}Z`} fill={PAL.orangeShade} />
    <rect x={x - 2.5} y={y + 14} width="5" height="5" rx="1" fill={PAL.steel} />
    <path d={`M${x - 4} ${y - 10}V${y + 4}`} stroke={PAL.orangeLight} strokeWidth="2.6" strokeLinecap="round" />
  </g>
);

export default {
  // "de oordoppen": the earplugs. The real blue sign (ISO 7010, M003) shows a white head with ear muffs; no sign
  // shows plugs. So the sign is as it hangs on the wall, and the orange plugs on their cord lie in front of it.
  // (Question of the owner, 26 December 2026: the orange plugs in the blue disc were no real sign.)
  'w.oordoppen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {gehoorBord(50, 46, 42)}
      <path d="M71 94C70 118 104 120 103 92" fill="none" stroke={PAL.slate} strokeWidth="2.8" />
      <path d="M71 94C70 118 104 120 103 92" fill="none" stroke={PAL.steel} strokeWidth="1" />
      {plug(74, 78, 10)}
      {plug(101, 76, -8)}
    </g>
  ),
} as Record<string, () => JSX.Element>;
