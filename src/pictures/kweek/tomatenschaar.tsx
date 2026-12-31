import { trosschaar } from '../echt/gerei';
import type { JSX } from 'react';

export default {
  // "de tomatenschaar": the harvest scissors — small snips with orange handles at the bottom left
  // and short pointed steel blades at the top right, closing on the green stalk of a truss of
  // three red tomatoes that hangs on the right.
  'w.tomatenschaar': () => trosschaar(),
} as Record<string, () => JSX.Element>;
