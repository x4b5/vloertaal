import { rekeningen } from '../echt/twintigste';
import type { JSX } from 'react';

export default {
  // "de achterstand": the arrears — unpaid bills pile up on the table, the last one with a red reminder and the
  // sum still to pay; the purse beside them is empty. A memory picture ('hook').
  'w.achterstand': () => (
    <g>
      {rekeningen()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
