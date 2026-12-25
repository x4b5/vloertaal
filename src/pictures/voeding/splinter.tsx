import { vingerSplinter, pincet } from '../echt/huisspul';
import type { JSX } from 'react';

export default {
  // "de splinter": the splinter — a fingertip seen from the pad side, a thin dark sliver of wood stuck in it
  // at a slant with a small red rim round where it went in; the steel tweezers come from the top right and
  // take hold of its end to pull it out.
  'w.splinter': () => (
    <g>
      {vingerSplinter()}
      {pincet()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
