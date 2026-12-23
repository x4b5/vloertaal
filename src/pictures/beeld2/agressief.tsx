import type { JSX } from 'react';
import { Hand, PAL, SKIN, limb } from '../kit';
import { Bust, StrangerBust } from '../bust';
import { TRUI } from '../leven/vreemde';

export default {
  // "agressief": aggressive (angry and wanting to hurt) — an angry customer (left) raises his fist at the worker
  // Bram, red anger lines over it; Bram leans back, afraid.
  // A memory picture ('hook').
  'w.agressief': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <g transform="translate(-12 -22.8) scale(1.2)">
        {/* Bram leans away, afraid */}
        <Bust who="bram" x={95} y={124} scale={0.5} emotion="afraid" tilt={10} flip />
        {/* The aggressive man: an angry face (the owner, 23 December 2026: no friendly person at this word), his fist up */}
        <StrangerBust x={31} y={124} scale={0.62} emotion="angry" trui={TRUI} />
        <path d={limb([50, 109], [58, 117], 10.6, 9.6)} fill={TRUI[0]} />
        <path d={limb([58, 117], [61, 98], 9.6, 8)} fill={TRUI[0]} />
        <Hand pose="fist" x={61} y={92} rotate={6} scale={0.46} skin={SKIN.henk} sleeve={TRUI} arm={10} />
      </g>
      <g transform="translate(-3 -10)">
        <path d="M10 34L16 42L9 46L15 54" fill="none" stroke={PAL.red} strokeWidth="4.2" />
        <path d="M22 16L27 26L19 28L24 38" fill="none" stroke={PAL.red} strokeWidth="4.2" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
