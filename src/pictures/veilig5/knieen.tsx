import { kniekant } from '../echt/tiende';
import type { JSX } from 'react';

export default {
  // "de knieën": the knees — a person in shorts sits on a chair, seen from the front: the bare knees, a
  // yellow ring round each.
  'w.knieen': () => kniekant(),
} as Record<string, () => JSX.Element>;
