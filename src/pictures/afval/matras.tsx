import { matras } from '../echt/schuur';
import type { JSX } from 'react';

export default {
  // "de matras": the mattress — a thick mattress lying flat on a low wooden bed base, seen from the front
  // and a little above: the quilted top with its button tufts, the deep front band with its piped edges
  // and a carrying strap, and its shaded side. Lying, and thick: not a sheet of glass standing up.
  'w.matras': matras,
} as Record<string, () => JSX.Element>;
