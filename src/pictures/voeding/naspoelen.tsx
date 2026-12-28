import { spoelbord, spoelslang, spoelwater } from '../echt/werkdingen';
import type { JSX } from 'react';
import { Sparkle, Hand, PAL, SKIN } from '../kit';
import { Valt } from '../stroomt';

export default {
  // "naspoelen": to rinse (to wash off with clean water) — a hand holds a white plate tilted under the
  // stream of the rinse nozzle: where the water runs the plate is clean and shines, at its lower edge the
  // white foam runs off and falls away in bubbles.
  // On the intro card the foam bubbles fall from the plate's edge (three rounds: work you do again and again).
  'w.naspoelen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The hand holding the plate, its fingers under it */}
      <Hand pose="vel" x={15} y={77} rotate={62} scale={0.7} skin={SKIN.amina} sleeve={[PAL.white, PAL.paperShade]} arm={60} />
      {spoelbord()}
      {spoelwater()}
      <Valt h={9.8} n={12} vak={[38, 24, 32, 42]}><path d="M49 24C49 40 47 54 43 64M54.5 24C54.5 40 53 55 51 66M58 24C59 40 61 55 63 66" fill="none" stroke="#ffffff" strokeWidth="1.2" strokeDasharray="5 4.8" opacity=".8" /></Valt>
      {spoelslang()}
      <Sparkle x={38} y={70} r={6} color={PAL.sky} />
      {/* The bubbles falling away */}
      <Valt h={30} n={3} vak={[80, 78, 40, 42]}>
        {[[98, 96, 4], [90, 102, 3], [104, 104, 2.6]].map(([x, y, r]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill={PAL.white} stroke={PAL.mist} strokeWidth="1.4" />
        ))}
      </Valt>
      {/* The thumb of the hand on top of the plate's rim */}
      <Hand pose="velduim" x={15} y={77} rotate={62} scale={0.7} skin={SKIN.amina} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
