import type { JSX } from 'react';
import { Kop } from '../leven/kop';
import { Dots } from '../kitMeer';
import { Motion, QuestionMark, Ground, Hand, PAL, SKIN, limb } from '../kit';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';
import { KneelingLegs, Lying } from '../liggend';

export default {
  // "aanspreekbaar": responsive (he reacts when you talk to him) — drawing review 20 December 2026: before,
  // a hand from above pressed on his chest with shake lines, the picture of CPR (chest compressions), a
  // wrong act for this word in the lesson about calling 112. Now Amina kneels behind Bram, who lies on the
  // floor; she taps his SHOULDER (two small tap lines) and asks "hello?" (her bubble with the question
  // mark). His eyes are open and he answers (his own bubble with talking dots). No hand on the chest.
  // A memory picture ('hook'): it is shown with the meaning.
  'w.aanspreekbaar': () => (
    <g strokeLinejoin="round">
      <Ground cx={62} cy={104} rx={52} ry={4} />
      {/* Amina kneels behind him and taps his shoulder with a flat hand, asking; he lies in front of her knees */}
      <KneelingLegs x={76} y={76} floor={98} cloth={[PAL.navyLight, PAL.navy]} />
      <Bust who="amina" x={74} y={83} scale={0.46} expr="neutral" talk tilt={-8} flip />
      <Lying who="bram" head={<Kop who="bram" expr="neutral" talk gaze={[0, 0]} collar />} />
      <path d={limb([61.4, 71], [52, 78], 7.6, 7)} fill={PAL.green} />
      <Hand pose="side" x={49.6} y={79.8} rotate={-128} scale={0.36} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={14} mirror />
      <Motion x={54} y={74} dir={-110} spread={50} n={2} len={5} gap={4} color={PAL.line} width={2.6} />
      {/* "Hello? Can you hear me?" */}
      <Bubble x={42} y={2} w={32} h={25} naar={[65.7, 54.5, 57.3]}>
        <QuestionMark x={58} y={14.5} size={19} color={PAL.sky} />
      </Bubble>
      {/* His answer: a bubble whose tail comes down to his face */}
      <g>
        <path d="M24 46L22 64L34 46Z" fill={PAL.yellowLight} transform="translate(0 3)" />
        <Bubble x={6} y={20} w={40} h={28} tail="none" fill="#fff3d6" depth={PAL.yellowLight}>
          <Dots cx={26} cy={34} gap={10} r={3.6} color={PAL.yellowShade} />
        </Bubble>
        <path d="M24 46L22 64L34 46Z" fill="#fff3d6" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
