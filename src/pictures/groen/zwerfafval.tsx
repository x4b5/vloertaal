import { rommel } from '../echt/fabriek';
import type { JSX } from 'react';

export default {
  // "het zwerfafval": the litter (rubbish on the street) — rubbish lying loose on a patch of grass: a crushed
  // red drink can, a paper coffee cup on its side, a crumpled yellow crisp packet and a ball of paper.
  'w.zwerfafval': () => rommel(),
} as Record<string, () => JSX.Element>;
