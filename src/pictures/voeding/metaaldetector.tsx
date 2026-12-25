import { metaaldetector } from '../echt/gebouwtjes';
import type { JSX } from 'react';

export default {
  // "de metaaldetector": the metal detector — a steel arch over the production belt, a dark tunnel
  // inside with ice-blue detection waves, a control box with a green lamp on top; a food pack has just
  // come out on the right, the next one waits on the left.
  // On the intro card the pack rides through the arch (three rounds: the machine at work).
  'w.metaaldetector': () => metaaldetector(),
} as Record<string, () => JSX.Element>;
