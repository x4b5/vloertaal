import { Munt } from '../echt/vast';
import type { JSX } from 'react';
import { Bust, StrangerBust } from '../bust';
import { CurveArrow } from '../kitMeer';
import { Move, PAL } from '../kit';

export default {
  // "de tussenpersoon": the middleman (someone who arranges work for money) — a man in a dark suit (no
  // face: a stranger, StrangerBust) holds up a yellow hard hat, the job; his other hand is open, palm up,
  // and Jada's hand lays a coin in it: she pays him to get the work.
  // On the intro card the coin goes from her hand into his (once: she pays him).
  'w.tussenpersoon': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The two who find each other through him, on either side, and he between them, in front */}
      <Bust who="jada" x={23} y={112} scale={0.52} expr="pleased" bold />
      <Bust who="bram" x={97} y={112} scale={0.52} expr="pleased" flip bold />
      <StrangerBust x={60} y={122} scale={0.56} expr="pleased" />
      <CurveArrow from={[24, 42]} to={[53, 40]} bend={12} color={PAL.sky} width={5} head={9} />
      <CurveArrow from={[67, 38]} to={[95, 40]} bend={12} color={PAL.sky} width={5} head={9} />
      {/* The coin he earns with it */}
      <Move kind="slow" dy={-6} once>
        <Munt x={60} y={46} r={8} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
