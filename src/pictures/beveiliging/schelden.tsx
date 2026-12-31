import { JAS, VreemdeKop } from '../leven/vreemde';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';
import { Bubble } from '../kitMeer';
import { StrangerBust } from '../bust';

export default {
  // "schelden": to swear at someone — a stranger (not the cast), angry, shouts at someone; his speech bubble holds no words,
  // only a red lightning bolt and two black jagged lines: the ugly words (no letters or signs that read as letters).
  // On the intro card the bubble comes out of his mouth: three rounds (he goes on and on).
  'w.schelden': () => (
    <g strokeLinejoin="round">
      <StrangerBust x={36} y={120} scale={0.7} trui={JAS} head={<VreemdeKop emotion="angry" talk />} />
      <Move kind="from" dx={-22} dy={14}>
        <g transform="translate(20 0) scale(.84)">
        <Bubble x={50} y={12} w={60} h={42} fill="#ffe3dd" depth={PAL.redLight} naar={[34.3, 93.2, 61.9]} zak={28}>
          {/* No words: a red lightning bolt and a black jagged line, the ugly words */}
          <path d="M72 18L62 36H70L64 50L82 28H73L79 18Z" fill={PAL.red} />
          <path d="M84 40L87 33L90 40L93 33L96 40L99 33L102 40L105 33" fill="none" stroke={PAL.ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M84 26L87 19L90 26L93 19L96 26L99 19L102 26L105 19" fill="none" stroke={PAL.ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </Bubble>
        </g>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
