import type { JSX } from 'react';
import { uitleesapparaat, uitleesstekker } from '../echt/tweede';
import { Move } from '../kit';

export default {
  // "de diagnosecomputer": the diagnostic tester of a garage: a tablet in an orange rubber case with the engine lamp
  // and the list of faults on it, its cable in the socket under the dashboard. On the intro card the plug goes in.
  'w.diagnosecomputer': () => (
    <g>
      {uitleesapparaat()}
      <Move kind="from" dy={16}>{uitleesstekker()}</Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
