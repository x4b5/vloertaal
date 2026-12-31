import type { JSX } from 'react';
import { varken } from '../echt/dieren';

export default {
  // "het varken": the pig — a pink pig, side view, head to the left: a long round body on short
  // legs with dark hooves, the flat snout with its nostrils, a floppy ear over a small eye, the
  // curly tail.
  'w.varken': varken,
} as Record<string, () => JSX.Element>;
