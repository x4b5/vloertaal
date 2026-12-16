import type { JSX } from 'react';
import { Bubble, PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "rustig": calm, calmly — the conversation of the Gesprek family (Bram left, Henk right, as in
  // "de vraag" and "uitpraten"): Bram talks, and in his bubble one long, slow, even wave: he speaks
  // calmly, not fast and not too much ("te veel" of the same lesson is the glass running over).
  // A memory picture ('hook'): the gloss says the meaning.
  'w.rustig': () => (
    <g>
      <Bust who="henk" x={85.6} y={124} scale={0.54} flip bold expr="pleased" />
      <Bust who="bram" x={34.4} y={124} scale={0.54} bold talk expr="pleased" />
      <Bubble x={6} y={8} w={80} h={40} tail="left">
        <path d="M18 28Q27.5 21.5 37 28T56 28T75 28" fill="none" stroke={PAL.sky} strokeWidth="4.4" strokeLinecap="round" />
      </Bubble>
    </g>
  ),
} as Record<string, () => JSX.Element>;
