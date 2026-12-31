import { babyslaapzak } from '../echt/klusspul';
import type { JSX } from 'react';

export default {
  // "de slaapzak": the baby sleeping bag — a blue sleeping bag lying flat: no sleeves, two arm holes,
  // a round neck and a zip down the front, a moon and stars on it.
  'w.slaapzak': () => babyslaapzak(),
} as Record<string, () => JSX.Element>;
