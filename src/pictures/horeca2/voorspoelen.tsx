import { spoelbord, spoelslang, spoelwater } from '../echt/werkdingen';
import type { JSX } from 'react';
import { Hand, Move, PAL, SKIN } from '../kit';

export default {
  // "voorspoelen": to pre-rinse (to rinse before the machine) — a hand holds the spray head of the coiled
  // pre-rinse hose and sprays water down onto a dirty plate standing slanted in a steel sink; the food bits
  // wash off.
  // On the intro card the water sprays down from the head (three rounds: rinsing goes on).
  'w.voorspoelen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The dirty plate under the spray: sauce and leftovers that wash off */}
      <Hand pose="pinch" x={6} y={66} rotate={84} scale={0.88} skin={SKIN.jada} sleeve={[PAL.white, PAL.paperShade]} mirror />
      {spoelbord()}
      <path d="M46 72C52 66 66 66 74 70C82 72 86 78 78 80C66 82 48 80 46 72Z" fill={PAL.clay} opacity=".75" />
      <path d="M78 74Q84 72 88 76Q84 80 79 78ZM40 74Q44 70 48 73Q46 78 41 77Z" fill={PAL.leafShade} />
      <Move kind="from" dy={-22}>{spoelwater()}</Move>
      <path d="M96 88Q101 86 103 90Q99 93 96 91ZM86 95Q90 93 92 96Q89 99 86 97Z" fill={PAL.leafShade} />
      <path d="M102 97Q107 95 109 99Q105 102 102 100Z" fill={PAL.clay} />
      {spoelslang()}
      <Hand pose="knijp" x={6} y={66} rotate={84} scale={0.88} skin={SKIN.jada} mirror />
    </g>
  ),
} as Record<string, () => JSX.Element>;
