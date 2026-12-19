/**
 * Word pictures of "Straks en morgen" (u.future, 19 December 2026): the words of plans and the rota in
 * ./future/plan, the comparisons in ./future/compare, drawn in the house style (docs/tekenstijl.md).
 * Time and grammar words have no picture.
 */
import plan from './future/plan';
import compare from './future/compare';
import type { JSX } from 'react';

export default {
  ...plan,
  ...compare,
} as Record<string, () => JSX.Element>;
