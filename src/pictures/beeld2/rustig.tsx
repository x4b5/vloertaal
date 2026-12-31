import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

export default {
  // "rustig": calm, calmly — the conversation of the Gesprek family (Bram left, Henk right, as in
  // "de vraag" and "uitpraten"): Bram talks, and in his bubble one long, slow, even wave: he speaks
  // calmly, not fast and not too much ("te veel" of the same lesson is the glass running over).
  // A memory picture ('hook'): the gloss says the meaning.
  'w.rustig': () => (
    <g>
      <Bust who="henk" x={93} y={134} scale={0.7} flip bold expr="pleased" />
      <Bust who="bram" x={27} y={134} scale={0.7} bold talk expr="pleased" />
      <g transform="translate(6 0) scale(0.85)">
        <Bubble x={6} y={3} w={80} h={38} naar={[39.8, 107.6, 54.6]} zak={12}>
          <path d="M18 22Q27.5 15.5 37 22T56 22T75 22" fill="none" stroke={PAL.sky} strokeWidth="4.4" strokeLinecap="round" />
        </Bubble>
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
