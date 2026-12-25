import type { JSX } from 'react';
import { Cross, Tick } from '../kitMeer';
import { Ground } from '../kit';
import { Figure } from '../bust';
import { Pose } from '../poses';

export default {
  // "rechtop": upright, with the back straight — Jada twice: on the left bent over at the waist, her back
  // crooked, a cross; on the right standing tall, her back straight, a blue tick (blue since the
  // drawing review, 20 December 2026: a green tick reads as "your answer is right" in the app). The lesson is
  // lifting safely ("Buig door je knieën. Houd je rug recht."): the pair says what "rechtop" is by what it
  // is not (a lone figure facing us cannot show its back; the old side-on worker was thin and small). The kit's Figure and
  // the posed figure of ./poses.tsx.
  'w.rechtop': () => (
    <g>
      <Ground cx={60} cy={105} rx={50} ry={3.6} />
      {/* Bent over: the back forward, the head down, the arms hanging to the floor */}
      <Pose who="jada" x={25} y={63} s={0.92} lean={50} tilt={8} expr="disappointed" gaze={[1, 0.6]}
        near={[[1.6, 20], [0.4, 39.8]]} far={[[-1.2, 20], [-2.4, 39.8]]}
        nearArm={[[28.4, 0.6], [28.6, 9.4]]} farArm={[[17.4, -11], [19.6, 0.6]]}
      />
      <Cross x={14} y={22} r={9.6} />
      {/* Upright: the back straight, the chin level */}
      <Figure who="jada" x={86} y={103} s={0.94} step={0.2} expr="pleased" />
      <Tick x={109} y={15} r={9.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
