import { snelheidsknop, snelheidspaneel, snelleBand, snelleTegels } from '../echt/zeventiende';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

export default {
  // "de snelheid": the speed — a half-round speed dial on a dark machine panel, its scale green, yellow and
  // red, the needle far to the right (fast); under it a conveyor belt with three tiles racing along, motion
  // lines behind them. On the intro card the needle swings to the right and the tiles run in from the left
  // (three rounds: the line is running).
  'w.snelheid': () => (
    <g>
      {snelheidspaneel()}
      <Move kind="turn" turn={-110} at={[59, 55.5]}>
        <path d="M59 55.5L80 34" stroke={PAL.red} strokeWidth="3.4" strokeLinecap="round" />
      </Move>
      {snelheidsknop()}
      {snelleBand()}
      <Move kind="fast" dx={-26}>
        {snelleTegels()}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
