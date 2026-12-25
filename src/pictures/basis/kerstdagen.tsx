import { kerstboom } from '../echt/allerlei';
import type { JSX } from 'react';

export default {
  // "de kerstdagen": Christmas — a green Christmas tree in three tiers with a yellow star on top and red, blue and
  // yellow baubles, on a brown trunk, with two wrapped presents at its foot.
  'w.kerstdagen': () => (
    <g>
      {kerstboom()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
