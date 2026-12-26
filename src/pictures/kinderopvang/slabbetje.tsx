import type { JSX } from 'react';
import { slabbetje } from '../echt/vijfde';

export default {
  // "het slabbetje": the bib, with its neck, the press studs and the pocket for the crumbs.
  'w.slabbetje': slabbetje,
} as Record<string, () => JSX.Element>;
