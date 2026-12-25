import { looppad } from '../echt/gangen';
import type { JSX } from 'react';

export default {
  // "het looppad": the walkway — a green path painted on the grey yard, running away from the viewer
  // between two yellow lines, a big white walking figure painted on it, and a yellow-and-black
  // railing along its side that keeps the machines out.
  'w.looppad': () => looppad(),
} as Record<string, () => JSX.Element>;
