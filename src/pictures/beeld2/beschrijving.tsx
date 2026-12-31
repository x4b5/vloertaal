import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';
import { LostBoy } from '../child';

export default {
  // "de beschrijving": the description (what someone looks like) — Amina says what the lost boy
  // looks like: her bubble holds the boy of "verdwaald", and short pointer lines with a grey line of
  // words go to his cap and his red jacket, one by one. Not "omroepen" (Jada at the microphone with
  // the boy in her bubble): here the parts of how he looks are pointed out. A memory picture ('hook').
  'w.beschrijving': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Bust who="amina" x={31} y={129} scale={0.7} talk bold />
      <g transform="translate(14 0) scale(0.88)">
        <Bubble x={36} y={6} w={76} h={66} naar={[33.9, 98.3, 48.2]} zak={15.5}>
          <LostBoy x={58} y={68} s={0.84} />
          {/* Pointers: the cap, the red jacket */}
          <path d="M66 20H80" stroke={PAL.steelDark} strokeWidth="1.8" />
          <circle cx="66" cy="20" r="2" fill={PAL.steelDark} />
          <path d="M84 20H104" stroke={PAL.line} strokeWidth="3.6" />
          <path d="M66 45H80" stroke={PAL.steelDark} strokeWidth="1.8" />
          <circle cx="66" cy="45" r="2" fill={PAL.steelDark} />
          <path d="M84 45H104" stroke={PAL.line} strokeWidth="3.6" />
        </Bubble>
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
