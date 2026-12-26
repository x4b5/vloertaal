import { krammetje } from '../echt/tweede';
import { hangslotDicht } from '../echt/dagelijks';
import { overval } from '../echt/werkplaats';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "het hangslot": the lockout padlock — a big red padlock with a tall steel shackle, hanging from the
  // lock-off tab of a grey switch box at the top.
  // On the intro card: the shackle goes down into the body: locked, once and slowly (it locks: it happens once).
  'w.hangslot': () => (
    <g>
      {overval()}
      <Move kind="from" dy={-9} once>
        <g transform="translate(15 13) scale(.75)">{hangslotDicht()}</g>
      </Move>
      {krammetje()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
