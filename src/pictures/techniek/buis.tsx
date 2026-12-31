import { buis } from '../echt/metaal';
import type { JSX } from 'react';

export default {
  // "de buis": the pipe — one length of copper pipe lying slanted, rising to the top right; the open end
  // at the bottom left faces the viewer, a light rim round the dark hollow inside.
  'w.buis': buis,
} as Record<string, () => JSX.Element>;
