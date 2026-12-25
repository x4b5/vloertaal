import { persPlaat } from '../echt/werkplaats';
import { persStapel } from '../echt/werkplaats';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Move, PAL } from '../kit';

export default {
  // "persen": to press — a close-up of the press at work: a heavy steel press plate on its shiny
  // piston rod pushes down on a pile of flattened cardboard, a big blue arrow pointing down beside it.
  // On the intro card the plate comes down and the pile sinks under it (three rounds: the press at work).
  'w.persen': () => (
    <g>
      {persStapel()}
      <Move kind="from" dy={-26}>
        {persPlaat()}
      </Move>
      <Arrow from={[108, 22]} to={[108, 76]} color={PAL.sky} width={8} head={13} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
