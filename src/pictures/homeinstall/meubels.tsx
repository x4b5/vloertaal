import { meubels } from '../echt/buiten';
import type { JSX } from 'react';

export default {
  // "de meubels": the furniture — three pieces of a living room together: a tall wooden cupboard with
  // two doors on the left, a blue sofa, and a low wooden coffee table in front of it.
  'w.meubels': meubels,
} as Record<string, () => JSX.Element>;
