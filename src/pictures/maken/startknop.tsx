import { startdop, startkast } from '../echt/slotronde4';
import { type JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de startknop": the start button — the green sibling of the emergency stop: one big green push
  // button, a low cap with a domed top in a dark collar, alone on a steel button box.
  // On the intro card the green button is pushed down into its collar.
  // Once and slowly (the machine is switched on: it happens once).
  'w.startknop': () => (
    <g>
      {startkast()}
      <Move kind="fast" dy={-15} once>
        {startdop()}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
