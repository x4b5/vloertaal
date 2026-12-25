import { oudeSchoen } from '../echt/streng';
import type { JSX } from 'react';

export default {
  // "gebruikt": used (someone has used it) — a returned trainer that has clearly been worn: creases
  // across the toe, mud on the sole and splashed up its side, a worn heel.
  'w.gebruikt': () => (
    <g>{oudeSchoen()}</g>
  ),
} as Record<string, () => JSX.Element>;
