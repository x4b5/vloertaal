import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { QuestionMark, PAL, Shine } from '../kit';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

/** A small photo camera seen from the front, centred on (cx, cy), `w` wide. */
function Camera({ cx, cy, w }: { cx: number; cy: number; w: number }) {
  const k = w / 30;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${k})`} strokeLinejoin="round">
      <rect x="-9" y="-13" width="9" height="5" rx="1.2" fill={PAL.slateDark} />
      <rect x="-15" y="-9.6" width="30" height="21" rx="2.4" fill={PAL.slate} />
      <rect x="-15" y="-9.6" width="30" height="5" rx="2.4" fill={PAL.steelDark} />
      <circle cx="1" cy="1.4" r="7.6" fill={PAL.slateDark} />
      <circle cx="1" cy="1.4" r="5.2" fill={PAL.sky} />
      <circle cx="-0.6" cy="-0.2" r="1.8" fill={PAL.ice} />
      <rect x="9" y="-7.8" width="4.4" height="2.6" rx=".8" fill={PAL.yellowLight} />
    </g>
  );
}

export default {
  // "de toestemming": the permission — the Gesprek family (two people, a bubble each): Bram asks
  // with a camera and a question mark (may I take a photo?), Amina answers with the blue tick of the
  // drawing set (yes, you may). As "mogen" but in care and about a photo of someone: you ask first.
  // A memory picture ('hook').
  'w.toestemming': () => (
    <g>
      <Bust who="amina" x={94} y={134} scale={0.7} flip bold expr="pleased" talk />
      <Bust who="bram" x={26} y={134} scale={0.7} bold talk />
      <g transform="translate(3 0) scale(0.82)">
        <Bubble x={2} y={2} w={68} h={46} naar={[43.7, 111.6, 57.8]} zak={6.5}>
          <Camera cx={28} cy={26} w={34} />
          <QuestionMark x={58} y={24} size={24} color={PAL.sky} />
        </Bubble>
        <Shine d="M8 12Q10 7 16 6" width={2.6} opacity={0.8} />
      </g>
      <g transform="translate(7 0) scale(0.85)">
        <Bubble x={76} y={10} w={40} h={34} naar={[76.7, 107.6, 86.7]} zak={20}>
          <Tick x={96} y={27} r={12} />
        </Bubble>
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
