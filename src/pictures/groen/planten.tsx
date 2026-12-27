import { grasGat, aardhoop, plantje, gatRand } from '../echt/huisspul';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Move, PAL, SKIN } from '../kit';
import { Pose, type PoseLimb } from '../poses';
import { Vuist } from '../vuist';

/** Bram's far arm, at the other side of the ball of soil. */
const VER: PoseLimb = [[31, -8], [38, 0]];

export default {
  // "planten": to plant — Bram squats at a hole in the grass and lowers a young plant into it, a hand on each
  // side of its ball of soil; a heap of dug soil beside it and a blue arrow down.
  // Once on the intro card: the plant goes down into the hole (it is put in once).
  'w.planten': () => (
    <g>
      <g transform="translate(23 22) scale(.8)">{grasGat()}{aardhoop()}</g>
      <Arrow from={[106, 14]} to={[106, 46]} color={PAL.sky} width={7} head={12} />
      <Pose who="bram" x={33} y={85} s={0.95} lean={43} tilt={-2} expr="neutral" gaze={[1, 1]} thighFront
        near={[[17, -7], [9, 14]]} far={[[13, -6], [3, 13.6]]} nearArm={[[17, -8], [25.500, -2]]} farArm={VER}>
        <g transform="scale(1.0526) translate(-33 -85)">
          <Move kind="from" dy={-26} once>
            <g transform="translate(23 22) scale(.8) rotate(15 51 86) translate(102 0) scale(-1 1)">{plantje()}</g>
          </Move>
        </g>
        <Vuist arm={VER} skin={SKIN.bram[1]} />
      </Pose>
      <g transform="translate(23 22) scale(.8)">{gatRand()}</g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
