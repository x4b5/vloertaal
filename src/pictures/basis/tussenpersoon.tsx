import type { JSX } from 'react';
import { Bust, StrangerBust } from '../bust';
import { Hand, Move, PAL, SKIN, limb } from '../kit';
import { HardHat } from '../gear';

/** A gold coin, seen a little from the side. */
const coin = (x: number, y: number) => (
  <g>
    <ellipse cx={x} cy={y + 2.4} rx="8" ry="7" fill={PAL.yellowShade} />
    <ellipse cx={x} cy={y} rx="8" ry="7" fill={PAL.yellow} />
    <ellipse cx={x} cy={y} rx="4.4" ry="3.6" fill="none" stroke={PAL.yellowShade} strokeWidth="1.6" />
  </g>
);

export default {
  // "de tussenpersoon": the middleman (someone who arranges work for money) — a man in a dark suit (no
  // face: a stranger, StrangerBust) holds up a yellow hard hat, the job; his other hand is open, palm up,
  // and Jada's hand lays a coin in it: she pays him to get the work.
  // On the intro card the coin goes from her hand into his (once: she pays him).
  'w.tussenpersoon': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The middleman: the hard hat held up, the other hand open for the money */}
      <StrangerBust x={84} y={124} scale={0.58} />
      <path d={limb([102, 104], [104, 54], 9, 7.4)} fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
      <HardHat x={100} y={46.5} s={0.34} />
      <Hand pose="grip" x={104} y={54} scale={0.46} skin={SKIN.henk} />
      <Hand pose="side" x={100} y={98} rotate={-90} scale={0.62} skin={SKIN.henk} sleeve={[PAL.slate, PAL.slateDark]} arm={14} />
      {/* Jada, who pays: her hand over his, palm down */}
      <Bust who="jada" x={28} y={124} scale={0.5} expr="neutral" />
      <path d={limb([42, 112], [44, 80], 7.4, 5.6)} fill={SKIN.jada[0]} />
      <Hand pose="side" x={44} y={80} rotate={90} scale={0.5} skin={SKIN.jada} />
      {/* The coin, going from her fingers into his hand */}
      <Move kind="slow" dx={-4} dy={-12} once>
        {coin(70, 90)}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
