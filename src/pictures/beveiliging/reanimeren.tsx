import { Strijkt } from '../film';
import type { JSX } from 'react';
import { Kop } from '../leven/kop';
import { Motion, Ground, Hand, PAL, SKIN } from '../kit';
import { Lying } from '../liggend';
import { PoseFrame, poseParts } from '../poses';

const PLEK = { x: 85, y: 84, s: 1.05, left: true };
/** Bram on his knees, bent over the chest, his arms straight down from his shoulders. */
const helper = poseParts({
  who: 'bram', ...PLEK, lean: 28, tilt: 2, emotion: 'serious', gaze: [0.2, 1.8], hand: false, thighFront: true,
  near: [[10, 11], [-14, 10]], far: [[13, 10], [-10, 9]], nearArm: [[14, -14], [21.5, -1]], farArm: [[21, -9], [21.5, 1]],
});

export default {
  // "reanimeren": to do CPR (to press on the chest to save a life) — Henk lies on his back on the floor
  // (eyes closed); Bram kneels beside him, seen from the side, bent over him, and presses with straight
  // arms and both hands, one on the other, in the middle of his chest; short lines show the push.
  // On the intro card Bram's upper body pushes down onto the chest: 110 times a minute, five to six
  // centimetres deep, the arms straight and the chest up again after each push.
  'w.reanimeren': () => (
    <g strokeLinejoin="round">
      <Ground cx={62} cy={104} rx={54} ry={5} />
      <PoseFrame {...PLEK}>{helper.farShin}{helper.nearShin}{helper.farUpper}{helper.nearUpper}</PoseFrame>
      <Strijkt zaag n={8} ms={4100} dy={-4}>
        <PoseFrame {...PLEK}>{helper.farArm}{helper.body}</PoseFrame>
      </Strijkt>
      {/* Henk on his back, eyes closed */}
      <Lying who="henk" clothes={[PAL.purple, PAL.purpleShade, PAL.purple, PAL.purpleShade, PAL.navyLight, PAL.navy]} head={<Kop who="henk" emotion="rest" gaze={[0, 0]} />} />
      {/* The two flat hands on the chest, one on the other */}
      <Strijkt zaag n={8} ms={4100} dy={-4}>
        <Hand pose="side" x={62} y={87.4} rotate={-84} scale={0.33} skin={SKIN.bram} mirror />
        <PoseFrame {...PLEK}>{helper.nearArm}</PoseFrame>
        <Hand pose="side" x={60.5} y={83.6} rotate={-96} scale={0.33} skin={SKIN.bram} mirror />
      </Strijkt>
      <Motion x={53} y={78} dir={205} spread={30} n={2} len={6} gap={15} color={PAL.line} width={2.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
