import { tros } from '../echt/gewas';
import type { JSX } from 'react';

export default {
  // "de tros": the truss — a green branching stalk arching over six ripe red tomatoes that hang
  // from it on short little stems, each with its green calyx.
  'w.tros': () => <g transform="translate(-19 -2)">{tros()}</g>,
} as Record<string, () => JSX.Element>;
