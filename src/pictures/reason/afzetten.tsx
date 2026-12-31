import type { JSX } from 'react';
import { Ground, Move } from '../kit';
import { afzetlint, afzetpalen } from '../echt/zesentwintigste';

export default {
  // "afzetten": to close off — two red and white posts on rubber feet with barrier tape between them.
  // On the intro card the tape is pulled from the left post to the right one.
  'w.afzetten': () => (
    <g>
      <Ground cx={60} cy={104} rx={53} ry={3.5} />
      <Move kind="grow" once>{afzetlint()}</Move>
      {afzetpalen()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
