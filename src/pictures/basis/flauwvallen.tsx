import { Doet, HANGT } from '../doet';
import type { JSX } from 'react';
import { Ground, PAL } from '../kit';

export default {
  // "flauwvallen": to faint — drawing review 20 December 2026: before, Amina knelt by Bram lying on the floor,
  // which showed what comes after (first aid, "aanspreekbaar") and not the fainting itself. Now Bram alone
  // sinks away: his knees buckle, his body slumps, his head drops forward with the eyes closed, his arms hang
  // limp, half way to the floor; short grey lines over his shoulders show he is going down. No helper, and no
  // spiral (that is "duizelig"), no tumble through the air (that is "vallen").
  // On the intro card he sinks down from standing, slowly and once.
  'w.flauwvallen': () => (
    <g strokeLinecap="round">
      <Ground cx={58} cy={105} rx={34} ry={4} />
      {/* The lines of going down, over him */}
      <path d="M16 14V26M88 24V36M94 40V50" stroke={PAL.line} strokeWidth="3.2" opacity=".75" />
      <Doet ms={3400}
        momenten={[
          [0, { x: 53, y: 56, lean: 0, tilt: 0, farFoot: 0, far: [46, 101], near: [61, 101], ...HANGT }],
          [0.22, { x: 55, y: 56, lean: 5, tilt: 6, farFoot: 4, far: [46, 101], near: [61, 101], ...HANGT }],
          [0.45, { x: 53, y: 57, lean: -7, tilt: -8, farFoot: 6, far: [45, 101], near: [62, 101], nearArm: [[9, -14], [9, -2]], farArm: [[-16, -13], [-16, -1]] }],
        ]}
        who="bram" x={58} y={68} s={1.22} lean={-30} tilt={-12} emotion="rest" gaze={[0, 1]}
          near={[[17, 12], [4, 26.6]]} far={[[6, 20.4], [-12, 26.4]]}
          nearFoot={4} farFoot={40}
        nearArm={[[-5.600, -14.800], [-10.600, -3]]} farArm={[[-26.500, -6.400], [-26, 6.400]]} open="slap"
      />
    </g>
  ),
} as Record<string, () => JSX.Element>;
