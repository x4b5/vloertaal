import { persPlaat } from '../echt/werkplaats';
import { persStapel } from '../echt/werkplaats';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { PAL, r1 } from '../kit';
import { Film } from '../film';
import { zacht } from '../gang';

export default {
  // "persen": to press — a close-up of the press at work: a heavy steel press plate on its shiny
  // piston rod pushes down on a pile of flattened cardboard, a big blue arrow pointing down beside it.
  // On the intro card the plate comes down and the pile sinks under it (three rounds: the press at work).
  'w.persen': () => (
    <g>
      {/* The plate comes down on the pile and pushes it together */}
      <Film ms={3400} draw={(t) => {
        const duw = zacht(t, 0.42, 0.9);
        return (
          <>
            <g transform={`translate(0 110) scale(1 ${r1((1.16 - 0.16 * duw) * 100) / 100}) translate(0 -110)`}>{persStapel()}</g>
            <g transform={`translate(0 ${r1(-26 + 17 * zacht(t, 0.04, 0.42) + 9 * duw)})`}>{persPlaat()}</g>
          </>
        );
      }} />
      <Arrow from={[108, 22]} to={[108, 76]} color={PAL.sky} width={8} head={13} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
