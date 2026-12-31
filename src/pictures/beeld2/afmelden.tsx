import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

export default {
  // "afmelden": to sign off (say that you are done and leave) — at the end of the day Bram tells
  // Henk, his boss, that he is done (a blue tick in his bubble: done) and waves goodbye; Henk nods,
  // pleased. The two of the Gesprek family (Bram left, Henk right). A memory picture ('hook'):
  // the gloss says the meaning.
  'w.afmelden': () => (
    <g>
      <g transform="translate(-15 -28) scale(1.25)">
        <Bust who="henk" x={92} y={124} scale={0.56} flip bold expr="pleased" />
        <Bust
          who="bram"
          x={43.5}
          y={124}
          scale={0.56}
          bold
          talk
          expr="pleased"
          reach={[{ side: 'l', mirror: true, x: 20.5, y: 97, rotate: -4, scale: 0.46, elbow: [17, 111] }]}
        />
      </g>
      <g transform="translate(19 -2) scale(0.85)">
        <Bubble x={38} y={8} w={50} h={38} naar={[41.6, 99.4, 56.4]} zak={7}>
          <Tick x={63} y={26} r={13} />
        </Bubble>
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
