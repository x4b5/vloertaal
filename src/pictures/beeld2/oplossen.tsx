import type { JSX } from 'react';
import { oplossen } from '../echt/vijfde';

export default {
  // "oplossen": to solve, to sort out: a pipe that leaks, then the same pipe with a clamp round it.
  'w.oplossen': oplossen,
} as Record<string, () => JSX.Element>;
