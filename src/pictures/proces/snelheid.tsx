import { snelheidsknop, snelheidspaneel, snelleBand, snelleTegels } from '../echt/zeventiende';
import type { JSX } from 'react';
import { PAL, r1 } from '../kit';
import { Film } from '../film';
import { zacht } from '../gang';

const MS = 3800;

export default {
  // "de snelheid": the speed — a half-round speed dial on a dark machine panel, its scale green, yellow and
  // red, the needle far to the right (fast); under it a conveyor belt with three tiles racing along, motion
  // lines behind them. On the intro card the needle swings to the right and the tiles run in from the left
  // (three rounds: the line is running).
  'w.snelheid': () => (
    <g>
      {snelheidspaneel()}
      {/* The needle goes up as the belt runs faster */}
      <Film ms={MS} draw={(t) => <path d="M59 55.5L80 34" stroke={PAL.red} strokeWidth="3.4" strokeLinecap="round" transform={`rotate(${r1(-110 * (1 - zacht(t, 0.1, 0.8)) + (t < 1 && t > 0.8 ? Math.sin(t * 70) : 0))} 59 55.5)`} />} />
      {snelheidsknop()}
      {snelleBand()}
      <clipPath id="snelle-weg"><path d="M9 60H112V90H9Z" /></clipPath>
      <g clipPath="url(#snelle-weg)">
        {/* The tiles lie 23.5 apart: every shift of that is a new tile */}
        <Film ms={MS} draw={(t) => {
          const x = r1(((-470 * (1 - t ** 1.9)) % 23.5));
          return <>{t < 1 && <g transform={`translate(${r1(x - 23.5)} 0)`}>{snelleTegels()}</g>}<g transform={`translate(${x} 0)`}>{snelleTegels()}</g></>;
        }} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
