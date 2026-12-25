import { HandRug } from '../handrug';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Move, PAL, SKIN, Shine } from '../kit';

/** A juice carton standing with its bottom at (x, 96): right side, front, gable top, its label an orange with a leaf. */
const carton = (x: number) => (
  <g>
    <path d={`M${x + 22} 50L${x + 29} 44V90L${x + 22} 96Z`} fill={PAL.paperShade} />
    <rect x={x} y="50" width="22" height="46" rx="1.5" fill={PAL.white} />
    <path d={`M${x} 50L${x + 4} 38H${x + 18}L${x + 22} 50Z`} fill={PAL.mist} />
    <path d={`M${x + 4} 38L${x + 11} 33H${x + 25}L${x + 18} 38Z`} fill={PAL.paperShade} />
    <circle cx={x + 11} cy="72" r="8" fill={PAL.orange} />
    <path d={`M${x + 11} 64Q${x + 15} 59 ${x + 19} 61Q${x + 16} 66 ${x + 11} 64Z`} fill={PAL.leaf} />
    <rect x={x + 3} y="86" width="16" height="4" rx="1" fill={PAL.orange} />
  </g>
);

export default {
  // "facen": to face up (to pull the products to the front, label forward) — a deep shelf with two juice
  // cartons: one already at the front edge, its label to the front; the other has stood far back on the
  // shelf, and a hand from the right has just pulled it forward next to it, a blue arrow from the back to
  // the front. On the intro
  // card that carton comes forward from the back of the shelf with the hand: three rounds (you do it
  // along the whole shelf).
  'w.facen': () => (
    <g strokeLinejoin="round">
      {/* The shelf: back wall, the deep shelf top seen from above, its front edge */}
      <rect x="32" y="12" width="80" height="58" rx="2" fill={PAL.ice} />
      <path d="M6 98L32 66H112V98Z" fill={PAL.mist} />
      <rect x="4" y="96" width="110" height="10" rx="2" fill={PAL.slate} />
      <rect x="4" y="96" width="110" height="3" rx="1.5" fill={PAL.steel} />
      {carton(14)}
      <Arrow from={[100, 16]} to={[86, 36]} color={PAL.sky} width={6} head={11} />
      <Move kind="from" dx={20} dy={-26}>
        {carton(56)}
        {/* The hand round the carton's side edge, from the right (the grip pose of 5 December 2026) */}
        <HandRug pose="om" x={103} y={66} rotate={-84} scale={0.7} arm={60} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} />
      </Move>
      <Shine d="M10 101H40" width={2.2} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
