import { ontdooiIjs } from '../echt/allerlei';
import { ontdooiKip } from '../echt/allerlei';
import { ontdooiBord } from '../echt/allerlei';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

export default {
  // "ontdooien": to thaw, to defrost — the same piece of meat, now on a plate: only a thin, rounded bit of
  // ice is left on it, drops of water run off and a puddle of water lies on the plate, two small bits of ice melt beside it.
  // On the intro card the ice sinks down to its thin bit as it melts, and the drops fall. Once (it melts
  // once).
  'w.ontdooien': () => (
    <g>
      {ontdooiBord()}
      {ontdooiKip()}
      <Move kind="sag" grow={1.5} once>
        {ontdooiIjs()}
      </Move>
      <Move kind="drop" dy={-14} once>
        <g fill={PAL.sky}>
          <path d="M22 66Q27 74 27 78A5 5 0 0 1 17 78Q17 74 22 66Z" />
          <path d="M112 82Q117 90 117 94A5 5 0 0 1 107 94Q107 90 112 82Z" />
        </g>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
