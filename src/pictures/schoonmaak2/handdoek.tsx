import { badhanddoek } from '../echt/elfde';
import type { JSX } from 'react';

export default {
  // "de handdoek": the towel — a light terry towel over a rail, with folds, a woven blue band and a hem
  // with short threads.
  'w.handdoek': () => badhanddoek(),
} as Record<string, () => JSX.Element>;
