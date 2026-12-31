import { puinhoop } from '../echt/slotronde4';
import type { JSX } from 'react';

export default {
  // "het puin": the rubble — a heap of broken stuff on the ground: grey lumps of concrete, broken red bricks
  // lying every way, and small chips and dust around the foot of the heap.
  'w.puin': () => puinhoop(),
} as Record<string, () => JSX.Element>;
