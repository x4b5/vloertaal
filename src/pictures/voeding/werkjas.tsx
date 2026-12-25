import type { JSX } from 'react';
import { werkjas } from '../echt/textiel';

export default {
  // "de werkjas": the work coat — a long white work coat on a hanger: collar and lapels, a row of press
  // studs down the front, two pockets, the long sleeves hanging down.
  'w.werkjas': werkjas,
} as Record<string, () => JSX.Element>;
