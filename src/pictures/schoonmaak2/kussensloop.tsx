import { kussensloop } from '../echt/drieendertigste';
import type { JSX } from 'react';

export default {
  // "de kussensloop": the pillowcase — a light-blue striped case, its white mouth open at the right, the plump
  // white pillow half in it.
  'w.kussensloop': () => kussensloop(),
} as Record<string, () => JSX.Element>;
