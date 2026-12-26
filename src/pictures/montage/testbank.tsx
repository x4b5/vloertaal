import { proefbank, proefGoed, proefkabels } from '../echt/zestiende';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de testbank": the test bench — a workbench with a product on it, plugged into a tester whose
  // screen shows a big green tick and a green lamp; a red and a black cable run between them.
  'w.testbank': () => (
    <g>
      {proefbank()}
      <Move kind="from" dx={14} dy={10}>
        {proefkabels()}
      </Move>
      <Move kind="show">{proefGoed()}</Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
