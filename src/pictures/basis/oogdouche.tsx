import type { JSX } from 'react';
import { oogdoucheBord } from '../echt/borden';

export default {
  // "de oogdouche": the eye wash, as the real green sign shows it (ISO 7010, E011): an eye over the spray of a
  // fountain, and the white cross of first aid. On the intro card the spray comes up to the eye.
  'w.oogdouche': oogdoucheBord,
} as Record<string, () => JSX.Element>;
