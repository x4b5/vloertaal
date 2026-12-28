import { liftrail, zuigkop, zuigslang } from '../echt/figspul2';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Ground, Move, r1 } from '../kit';
import { Pose } from '../poses';
import { Film } from '../film';
import { zacht } from '../gang';

const MS = 3200;
/** How far the box still is under where it is drawn. */
const laag = (t: number) => 9 * (1 - zacht(t, 0.16, 0.9));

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
      {/* The tube draws itself together and the box comes off the floor; his hand goes up with the handle */}
      <Film ms={MS} draw={(t) => {
        const y = laag(t);
        return <><g transform={`translate(0 22) scale(1 ${r1((1 + y / 45) * 100) / 100}) translate(0 -22)`}>{zuigslang()}</g><g transform={`translate(0 ${r1(y)})`}>{zuigkop()}</g></>;
      }} />
      {/* Bram, his hand on the handle */}
      <Film ms={MS} draw={(t) => (
      <Pose who="bram" x={94} y={72} s={0.8} left lean={4} gaze={[1, 0.2]} expr="neutral"
        near={[[3, 21], [2, 40.5]]} far={[[-4, 21], [-6, 40.5]]}
        nearArm={[[17, r1(-17 + laag(t) * 0.9)], [25.9, r1(-31 + laag(t) / 0.8)]]}
      />
      )} />
      {/* The way it goes: up */}
      <Move kind="show">
        <Arrow from={[15, 70]} to={[15, 36]} width={6.5} head={10} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
