import { hooi } from '../echt/gewas';
import type { JSX } from 'react';

export default {
  // "het hooi": the hay — a loose heap of green-yellow dried grass with stalks sticking out of it,
  // and a pitchfork leaning against it with its three tines up.
  'w.hooi': () => hooi(),
} as Record<string, () => JSX.Element>;
