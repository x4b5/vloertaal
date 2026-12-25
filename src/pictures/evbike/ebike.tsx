import type { JSX } from 'react';
import { ebike } from '../echt/rijwielen';

export default {
  // "de e-bike": the e-bike — the bike of "de fiets" in green, with what makes it electric: a big dark
  // battery along the down tube with a yellow lightning bolt on it, and the grey motor round the pedals.
  'w.ebike': ebike,
} as Record<string, () => JSX.Element>;
