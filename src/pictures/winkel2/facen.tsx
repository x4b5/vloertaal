import { sappak, schap } from '../echt/veilig';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Move, PAL, SKIN , Hand } from '../kit';

export default {
  // "facen": to face up (to pull the products to the front, label forward) — a deep shelf with two juice
  // cartons: one already at the front edge, its label to the front; the other has stood far back on the
  // shelf, and a hand from the right has just pulled it forward next to it, a blue arrow from the back to
  // the front. On the intro
  // card that carton comes forward from the back of the shelf with the hand: three rounds (you do it
  // along the whole shelf).
  'w.facen': () => (
    <g strokeLinejoin="round">
      {schap()}
      {sappak()}
      <Arrow from={[104, 16]} to={[90, 36]} color={PAL.sky} width={6} head={11} />
      <Move kind="from" dx={20} dy={-26}>
        <g transform="translate(40 0)">{sappak()}</g>
        {/* The hand round the carton's side edge, from the right */}
        <Hand pose="rand" x={108} y={70} rotate={-88} scale={0.72} arm={60} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
