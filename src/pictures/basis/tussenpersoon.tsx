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
      {/* The middleman: his far arm, bent, holds up the hard hat, the other hand open for the money */}
      <StrangerBust x={82} y={124} scale={0.58} />
      <path d={limb([101, 108], [112, 84], 10, 8.6)} fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
      <path d={limb([112, 84], [105, 58], 8.6, 7)} fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
      <circle cx="112" cy="84" r="4.2" fill={PAL.slate} />
      <HardHat x={101} y={46.5} s={0.34} />
      <Hand pose="grip" x={105} y={56} rotate={-10} scale={0.44} skin={SKIN.henk} sleeve={[PAL.slate, PAL.slateDark]} arm={8} />
      <Hand pose="side" x={84} y={113} rotate={-86} scale={0.5} skin={SKIN.henk} sleeve={[PAL.slate, PAL.slateDark]} arm={30} />
      {/* The coin, going from her fingers into his hand */}
      <Move kind="slow" dx={-6} dy={-8} once>
        {coin(66, 102)}
      </Move>
      {/* Jada, who pays: her fingers just letting go of the coin */}
      <Bust who="jada" x={26} y={124} scale={0.5} expr="neutral" reach={[{ side: 'r', pose: 'side', x: 43, y: 92, rotate: 100, scale: 0.42, elbow: [47, 116] }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
