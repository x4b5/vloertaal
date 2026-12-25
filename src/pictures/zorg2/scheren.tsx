import { tondeuse } from '../echt/zorgding';
import type { JSX } from 'react';
import { Bust } from '../bust';
import { Hand, Move, PAL, SKIN } from '../kit';

export default {
  // "scheren": to shave — the carer's hand holds an electric shaver against Henk's (the client's) cheek;
  // grey stubble is still on his other cheek.
  // On the intro card the shaver goes up and down his cheek (three rounds).
  'w.scheren': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="henk" x={56} y={150} scale={1.02} expr="pleased" bold />
      {/* Stubble on the cheek not yet shaved */}
      {[[30, 82], [34, 87], [29, 90], [36, 93], [32, 97], [40, 98], [27, 85]].map(([x, y], i) => (
        <circle key={i} cx={x + 15} cy={y - 3} r="1" fill={PAL.steel} />
      ))}
      <Move kind="from" dy={20}>
        <g transform="translate(3 15)">
        <g transform="translate(46 81) rotate(-60) scale(.55) translate(-60 -14)">{tondeuse()}</g>
        {/* The carer's fist round the shaver (5 December 2026, pose "grip"), the arm from the right */}
        <Hand pose="grip" x={94} y={98} rotate={-110} scale={0.8} skin={SKIN.jada} sleeve={[PAL.sky, PAL.skyShade]} />
        </g>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
