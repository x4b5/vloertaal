import type { JSX } from 'react';
import { toetsenbord } from '../echt/werkdingen';

export default {
  // "het toetsenbord": the keyboard — a dark computer keyboard lying flat, seen from the front left: rows of
  // light keys and the long space bar in front.
  'w.toetsenbord': toetsenbord,
} as Record<string, () => JSX.Element>;
