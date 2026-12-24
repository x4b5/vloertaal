import type { JSX } from 'react';
import { Move, PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "ademen": to breathe — Amina, calm with her eyes closed, breathes out: three soft light-blue
  // breath lines come out of her nose and mouth.
  // On the intro card the breath lines grow out of her mouth: three rounds (breathing goes on and on).
  'w.ademen': () => (
    <g strokeLinejoin="round">
      <Bust who="amina" x={46} y={118} scale={0.78} emotion="rest" bold />
      <Move kind="grow" grow={0.2}>
        <g fill="none" strokeLinecap="round">
          <path d="M58 66Q68 58 78 62T98 56Q104 53 109 56" stroke={PAL.sky} strokeWidth="4.4" />
          <path d="M60 72Q70 67 80 72T100 72Q106 69 111 72" stroke={PAL.blueLight} strokeWidth="4.4" />
          <path d="M58 77Q68 76 77 82T96 88" stroke={PAL.sky} strokeWidth="4.4" />
        </g>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
