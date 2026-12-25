import type { JSX } from 'react';
import { ExclaimMark } from '../kitMeer';
import { PAL } from '../kit';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

export default {
  // "de melding": the report (you tell that something is wrong) — Bram talking, his speech bubble holds
  // a big red exclamation mark: he reports that something is wrong.
  'w.melding': () => (
    <g strokeLinejoin="round">
      <Bust who="bram" x={34} y={112} scale={0.64} talk bold />
      <Bubble x={60} y={8} w={50} h={48} fill="#ffe9e4" depth={PAL.redLight} naar={[46.1, 73.1, 70]} zak={6}>
        <ExclaimMark x={85} y={32} size={36} color={PAL.red} />
      </Bubble>
    </g>
  ),
} as Record<string, () => JSX.Element>;
