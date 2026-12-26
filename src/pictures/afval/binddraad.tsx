import type { JSX } from 'react';
import { draadrol } from '../echt/vijfentwintigste';

export default {
  // "het binddraad": the binding wire — a coil of steel wire tied with a red band, its end bent to an eye.
  'w.binddraad': draadrol,
} as Record<string, () => JSX.Element>;
