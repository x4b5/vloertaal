import { schimmelTomaat } from '../echt/voedsel';
import type { JSX } from 'react';

export default {
  // "de schimmel": the mould — a big red tomato with its green calyx, sick: a brown rotten spot under
  // a fuzzy grey-white patch of grey mould, and a smaller patch beside it.
  'w.schimmel': () => schimmelTomaat(),
} as Record<string, () => JSX.Element>;
