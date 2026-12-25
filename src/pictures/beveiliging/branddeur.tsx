import { branddeurKozijn, branddeurBlad } from '../echt/werkspul';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de branddeur": the fire door (it stops fire and smoke) — a heavy grey steel door in its frame, with a
  // narrow window of wired glass, a long push bar, a door closer arm at the top, and a round red sign with
  // a white flame on it; an orange flame burns at the foot of the wall beside it, but the door is shut.
  // Once: the door swings shut (the door closer pulls it to).
  'w.branddeur': () => (
    <g>
      {branddeurKozijn()}
      <Move kind="grow" grow={0.3} once>{branddeurBlad()}</Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
