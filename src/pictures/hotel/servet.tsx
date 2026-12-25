import { servet } from '../echt/huisraad';
import type { JSX } from 'react';

export default {
  // "het servet": the napkin — a table laid for one, seen from above: a white plate in the middle, the knife
  // on its right, and on its left a white cloth napkin folded in a long strip (a blue hem at both ends, a
  // fold down its length) with the fork lying on it.
  'w.servet': servet,
} as Record<string, () => JSX.Element>;
