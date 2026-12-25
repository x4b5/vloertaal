import { beamer } from '../echt/loods';
import type { JSX } from 'react';

export default {
  // "de beamer": the projector — a white projector box on the right with a big dark lens, throwing a
  // pale beam of light up to the left onto a screen, where a picture (a sun over two hills) shows.
  // On the intro card the lamp goes on: the beam and the picture fade in. Once and slowly (it is switched on once).
  'w.beamer': beamer,
} as Record<string, () => JSX.Element>;
