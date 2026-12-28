import { liftrail, zuigkop, zuigslang } from '../echt/figspul2';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Ground, Move } from '../kit';
import { Pose } from '../poses';

export default {
  // "de tilhulp": the lifting aid — Bram lifts a steel plate with a vacuum lifter: a ribbed grey tube hanging
  // from a rail, the wide black suction pad on the plate, and Bram's hand on the orange handle at its head.
  // Once and slowly: a load is lifted once (the owner's sunrise rule; lifting it three times looks odd).
  'w.tilhulp': () => (
    <g strokeLinejoin="round">
      <Ground cx={58} cy={106} rx={50} ry={4} />
      {/* The rail at the top, with the trolley */}
      {liftrail()}
      {/* The ribbed vacuum tube */}
      {zuigslang()}
      {/* The lift: the head, the pad and the plate come up from the floor */}
      <Move kind="from" dy={9} once>
      {zuigkop()}
      </Move>
      {/* Bram, his hand on the handle */}
      <Pose who="bram" x={94} y={72} s={0.8} left lean={4} gaze={[1, 0.2]} expr="neutral"
        near={[[3, 21], [2, 40.5]]} far={[[-4, 21], [-6, 40.5]]}
        nearArm={[[17, -17], [25.900, -31]]}
      />
      {/* The way it goes: up */}
      <Move kind="show">
        <Arrow from={[15, 70]} to={[15, 36]} width={6.5} head={10} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
