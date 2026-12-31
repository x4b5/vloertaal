import { beslotenRuimte } from '../echt/werktuig';
import type { JSX } from 'react';

export default {
  // "de besloten ruimte": the confined space — a big grey steel tank lying on two feet, with one small
  // round manhole on its front standing open: dark inside, its round cover hinged to the side.
  'w.beslotenruimte': beslotenRuimte,
} as Record<string, () => JSX.Element>;
