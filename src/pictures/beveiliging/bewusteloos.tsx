import type { JSX } from 'react';
import { CastHead } from '../../components/Characters';
import { Bubble, Ground, Hand, Motion, PAL, SKIN, QuestionMark, limb } from '../kit';
import { Bust } from '../bust';
import { KneelingLegs, Lying } from '../liggend';

export default {
  // "bewusteloos": unconscious (the person does not wake up) — Bram lies on his back on the floor, eyes
  // closed, an arm limp on the floor; Amina kneels behind him, taps his SHOULDER and asks "hello?", and
  // he does not answer. Drawing review 20 December 2026: before, a hand from above pressed on his chest
  // with shake lines, the picture of CPR; now it is the same scene as w.aanspreekbaar, without his
  // open eyes and his answer, so the two words differ in exactly that.
  'w.bewusteloos': () => (
    <g strokeLinejoin="round">
      <Ground cx={62} cy={104} rx={52} ry={4} />
      {/* Amina kneels behind him and taps his shoulder with a flat hand, asking (as in w.aanspreekbaar) */}
      <KneelingLegs x={76} y={76} floor={98} cloth={[PAL.navyLight, PAL.navy]} />
      <Bust who="amina" x={74} y={83} scale={0.46} expr="neutral" talk tilt={-8} flip />
      <Lying who="bram" head={<CastHead who="bram" emotion="rest" gaze={[0, 0]} collar />} />
      <path d={limb([61.4, 71], [52, 78], 7.6, 7)} fill={PAL.green} />
      <Hand pose="side" x={49.6} y={79.8} rotate={-128} scale={0.36} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={14} mirror />
      <Motion x={54} y={74} dir={-110} spread={50} n={2} len={5} gap={4} color={PAL.line} width={2.6} />
      {/* "Hello? Can you hear me?" No answer */}
      <Bubble x={84} y={2} w={32} h={25} tail="left">
        <QuestionMark x={100} y={14.5} size={19} color={PAL.sky} />
      </Bubble>
    </g>
  ),
} as Record<string, () => JSX.Element>;
