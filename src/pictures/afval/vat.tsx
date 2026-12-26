import { olievat } from '../echt/dertiende';
import type { JSX } from 'react';

export default {
  // "het vat": the drum, the barrel — a blue steel drum standing upright: a round body with two
  // raised rings, a rim round the lit top and two screw caps (bungs) in the lid.
  'w.vat': () => olievat(),
} as Record<string, () => JSX.Element>;
