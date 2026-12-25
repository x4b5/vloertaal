import { kettingwerk } from '../echt/signaal';
import type { JSX } from 'react';

export default {
  // "de ketting": the chain — close up on a bike's drive: the big chainring at the pedals and the small
  // rear sprocket, the dark chain with its links running round both, and a drop of oil falling on it.
  'w.ketting': () => kettingwerk(),
} as Record<string, () => JSX.Element>;
