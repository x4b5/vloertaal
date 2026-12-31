import { Loopt } from '../loopt';
import { PANNEN } from '../echt/huis';
import { WIT } from '../echt/huis';
import { Huis } from '../echt/huis';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Ground, PAL } from '../kit';

export default {
  // "naar huis gaan": to go home — Jada in her work clothes walks along the path to her house (white
  // walls, red roof); a big curved arrow goes from her to the front door. On the intro card she walks
  // in from the left once and stops on the path.
  'w.naarhuis': () => {
    return (
      <g strokeLinejoin="round">
        <Ground cx={78} cy={95} rx={38} ry={4} /><Ground cx={26} cy={108} rx={18} ry={3} />
        <Huis x={78} y={95} s={1.18} muur={WIT} dak={PANNEN} deur={PAL.blue} />
        {/* The way home */}
        <CurveArrow from={[10, 38]} to={[46, 24]} bend={10} color={PAL.sky} width={6} head={11} />
        {/* Jada, walking to the right */}
        <Loopt n={4} who="jada" x={26} y={108} s={0.6} step={0.8} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
