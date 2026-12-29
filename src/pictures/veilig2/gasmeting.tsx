import { gasmelder, goedLampje, putOpen } from '../echt/veilig';
import type { JSX } from 'react';
import { Move, PAL, SKIN , Hand } from '../kit';

export default {
  // "de gasmeting": the gas test — a hand holds a small yellow gas detector (a screen with green bars, a
  // round sensor grille) down at an open manhole in the floor, seen from above: a steel ring, dark inside.
  // The hand lowers the detector to the opening, then the green light and its lines (three rounds: a test).
  'w.gasmeting': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {putOpen()}
      <Move kind="from" dy={-22}>
        {/* The detector on its cord, let down over the hole; the fingers round its side */}
        <Hand pose="vel" x={101} y={62} rotate={-78} scale={1} skin={SKIN.henk} sleeve={['#3d5a80', PAL.navyShade]} arm={52} />
        <g transform="translate(27.1 10.8) scale(.72)">{gasmelder()}</g>
        <Hand pose="velduim" x={101} y={62} rotate={-78} scale={1} skin={SKIN.henk} />
      </Move>
      <Move kind="show">
        <g transform="translate(27.1 10.8) scale(.72)">{goedLampje()}</g>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
