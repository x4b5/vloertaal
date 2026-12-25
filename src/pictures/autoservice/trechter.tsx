import { trechter } from '../echt/metaal';
import type { JSX } from 'react';

export default {
  // "de trechter": the funnel — a red plastic funnel standing in the filler hole on top of a steel engine
  // block; a golden stream of oil falls into its wide mouth, which is full of oil.
  'w.trechter': trechter,
} as Record<string, () => JSX.Element>;
