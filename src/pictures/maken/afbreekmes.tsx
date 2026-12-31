import { afbreekmes } from '../echt/klein';
import { type JSX } from 'react';

export default {
  // "het afbreekmes": the snap-off knife — a yellow box cutter rising to the top right, black slider on its
  // back, a long steel blade with a slanted tip and diagonal snap lines across it.
  'w.afbreekmes': afbreekmes,
} as Record<string, () => JSX.Element>;
