import { vloerput } from '../echt/slotronde4';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

export default {
  // "de afvoer": the drain — a big round steel floor drain with a slotted grate, set in a grey tiled
  // floor seen from above, and a stream of blue water running over the floor into it.
  // Three rounds: the water keeps running into the grate.
  'w.afvoer': () => (
    <g>
      {vloerput()}
      <Move kind="from" dx={-24} dy={-14}>
        <path d="M24 52Q32 58 42 62" fill="none" stroke={PAL.white} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M46 63C50 62 53 65 51 67C48 69 44 65 46 63ZM56 69C59 68 61 70 60 72C58 73 54 71 56 69Z" fill={PAL.ice} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
