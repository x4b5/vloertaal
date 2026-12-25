import { kashuis, kaslade } from '../echt/dagding';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de kassalade": the till drawer (the drawer with the money) — the drawer pulled out from under the
  // dark till, seen from above: a back row of four slots with banknotes (green, blue, clay, green) and a
  // front row of round cups with coins. Not the whole till of "de kassa": the drawer is the subject.
  // On the intro card the drawer slides out from under the till: once (it opens).
  'w.kassalade': () => (
    <g strokeLinejoin="round">
      <Move kind="from" dy={-30} once>
        {kaslade()}
      </Move>
      {/* The till above, its base over the back of the drawer */}
      {kashuis()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
