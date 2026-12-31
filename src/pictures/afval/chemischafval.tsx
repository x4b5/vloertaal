import { chemisch, kratRoodAchter, kratRoodVoor } from '../echt/kratten';
import type { JSX } from 'react';

export default {
  // "het chemisch afval": the chemical waste (dangerous waste, like paint and oil) — a red waste crate for small
  // chemical waste with in it a paint tin (a blue drip down its side, the lid on top), a dark oil bottle and
  // two batteries.
  'w.chemischafval': () => (
    <g>
      {kratRoodAchter()}
      {chemisch()}
      {kratRoodVoor()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
