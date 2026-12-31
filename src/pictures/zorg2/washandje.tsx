import type { JSX } from 'react';
import { washandje } from '../echt/zesde';

export default {
  // "het washandje": the washcloth (a small cloth like a glove): a blue terry mitt on a hand, foam on it, the
  // basin behind.
  'w.washandje': washandje,
} as Record<string, () => JSX.Element>;
