import { PANNEN } from '../echt/huis';
import { WIT } from '../echt/huis';
import { Huis } from '../echt/huis';
import type { JSX } from 'react';
import { Figure } from '../bust';
import { CurveArrow } from '../kitMeer';
import { Ground, Move, PAL } from '../kit';

export default {
  // "naar huis gaan": to go home — Jada in her work clothes walks along the path to her house (white
  // walls, red roof); a big curved arrow goes from her to the front door. On the intro card she walks
  // in from the left once and stops on the path.
  'w.naarhuis': () => {
    return (
      <g strokeLinejoin="round">
        <Ground cx={60} cy={105} rx={50} ry={4} />
        <Huis x={86} y={105} s={1} muur={WIT} dak={PANNEN} deur={PAL.blue} />
        {/* The way home */}
        <CurveArrow from={[52, 18]} to={[92, 30]} bend={12} color={PAL.sky} width={7} head={12} />
        {/* Jada, walking to the right */}
        <Move kind="from" dx={-30} once>
          <Figure who="jada" x={34} y={104} s={0.84} step={0.8} />
        </Move>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
