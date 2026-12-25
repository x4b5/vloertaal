import { winkelpui } from '../echt/werkdingen';
import type { JSX } from 'react';
import { Figure } from '../bust';
import { Capuchon } from '../leven/vreemde';
import { ExclaimMark } from '../kitMeer';
import { PAL } from '../kit';

export default {
  // "de winkeldiefstal": the shoplifting — a shop (red-and-white awning over a window with full shelves)
  // and a person in a grey hood hurrying out of it to the right with goods under the arm, without paying;
  // a red exclamation mark above.
  'w.winkeldiefstal': () => (
    <g strokeLinejoin="round">
      {winkelpui()}
      {/* The thief hurrying away in a hoodie, goods under his arm */}
      <Figure who="stranger" x={90} y={104} s={0.76} step={1} trui={[PAL.steel, PAL.steelDark]} headSize={0.35} near={[[12, -58], [10, -52]]}
        head={<Capuchon c={[PAL.steel, PAL.steelDark]} emotion="worried" />}>
        <rect x="2" y="-64" width="17" height="15" rx="2" fill={PAL.yellow} />
        <rect x="13" y="-64" width="6" height="15" rx="2" fill={PAL.yellowShade} />
      </Figure>
      <ExclaimMark x={109} y={20} size={22} color={PAL.red} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
