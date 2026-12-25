import { koppeling } from '../echt/metaal';
import type { JSX } from 'react';

export default {
  // "de koppeling": the pipe fitting — a big brass compression coupling: a body between two large hex
  // nuts (lit top face, dark bottom face and right end), joining two thick copper pipe ends that come
  // in from left and right; the left pipe's open end shows. On the intro card the two pipe ends slide
  // in from both sides into the nuts.
  // On the intro card it plays once and slowly (it happens once: the pipes are joined).
  'w.koppeling': koppeling,
} as Record<string, () => JSX.Element>;
