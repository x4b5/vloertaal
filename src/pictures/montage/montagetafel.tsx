import { montagetafel } from '../echt/tweeendertigste';
import type { JSX } from 'react';

export default {
  // "de montagetafel": the assembly workbench — a bench with a thick wooden top on a blue steel frame, from the corner:
  // tools on the board behind it, a lamp over it, bins with screws and the part that is being put together.
  'w.montagetafel': () => montagetafel(),
} as Record<string, () => JSX.Element>;
