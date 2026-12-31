import { korrelzak } from '../echt/fabriek';
import type { JSX } from 'react';

export default {
  // "de grondstof": the raw material (what you make the product from) — round 8, 5 December 2026: on
  // the left an open white sack heaped full of small blue plastic pellets, a few spilled; a big arrow
  // goes from it to what is made from them on the right: a blue plastic crate. Before, sacks and drums
  // on a pallet: many small parts, and nothing said "what you make it from".
  'w.grondstof': () => korrelzak(),
} as Record<string, () => JSX.Element>;
