import { toiletpot } from '../echt/tweeendertigste';
import type { JSX } from 'react';

export default {
  // "de toiletpot": the toilet bowl — a white bowl that hangs on a tiled wall, seen from the corner: the seat down,
  // the lid up against the wall, the flush plate over it (no cistern, so it stays apart from "de wc").
  'w.toiletpot': () => toiletpot(),
} as Record<string, () => JSX.Element>;
