import type { JSX } from 'react';
import { breisel, mes } from '../echt/tweede';
import { Hand, Move, SKIN, Sparkle, PAL } from '../kit';

export default {
  // "de armbeschermer": the arm guard: a grey knitted sleeve from the wrist to the elbow, a knife lies on it and does
  // not go through.
  'w.armbeschermer': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Hand pose="vel" x={84} y={58} rotate={56} scale={0.94} skin={SKIN.jada} sleeve={['#c3ccd2', '#8b979f']} arm={64} />
      {breisel()}
      <Move kind="from" dx={-6} dy={-12} once>{mes()}</Move>
      <Sparkle x={37} y={72} r={7} color={PAL.yellow} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
