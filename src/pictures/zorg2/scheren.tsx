import { Strijkt } from '../film';
import { tondeuse } from '../echt/zorgding';
import type { JSX } from 'react';
import { Bust } from '../bust';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "scheren": to shave — the carer's hand holds an electric shaver against Henk's (the client's) cheek;
  // grey stubble is still on his other cheek.
  // On the intro card the shaver goes up and down his cheek (three rounds).
  'w.scheren': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="henk" x={56} y={150} scale={1.02} expr="pleased" bold />
      {/* Stubble on the cheek not yet shaved */}
      {[[30, 82], [34, 87], [29, 90], [36, 93], [32, 97], [40, 98], [27, 85]].map(([x, y], i) => (
        <path key={i} d={`M${x + 11} ${y - 5}l.9 1.1M${x + 13.6} ${y - 3.4}l.6 1.2M${x + 15.8} ${y - 5.4}l.8 1M${x + 12.4} ${y - 1}l.7 1.1M${x + 16.4} ${y - 1.6}l.7 1`} stroke="#77716c" strokeWidth=".55" opacity=".75" />
      ))}
      <Strijkt dy={20} n={3} ms={3200} op={[6, 0]}>
        <g transform="translate(-7 7) translate(47 82) scale(.72) translate(-47 -82)">
        <g transform="translate(46 81) rotate(-60) scale(.55) translate(-60 -14)">{tondeuse()}</g>
        {/* The carer's fist round the shaver (5 December 2026, pose "grip"), the arm from the right, on to the edge */}
        <Hand pose="grip" x={94} y={98} rotate={-122} scale={0.8} arm={110} skin={SKIN.jada} sleeve={[PAL.sky, PAL.skyShade]} />
        </g>
      </Strijkt>
    </g>
  ),
} as Record<string, () => JSX.Element>;
