import { afkortingkaarten } from '../echt/twintigste';
import type { JSX } from 'react';

export default {
  // "de afkorting": the abbreviation — a long word on a card, its first letters marked yellow, an arrow down and
  // the short form with its dot. Real letters: the short form is the word itself. A memory picture ('hook').
  'w.afkorting': () => (
    <g>
      {afkortingkaarten()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
