import { tegelbarst } from '../echt/eenendertigste';
import type { JSX } from 'react';

export default {
  // "de barst": the crack — a wall of white tiles seen from the front, a dark jagged crack running from the
  // top left down across three tiles to the bottom, splitting at its end.
  'w.barst': tegelbarst,
} as Record<string, () => JSX.Element>;
