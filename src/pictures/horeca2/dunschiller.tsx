import { schilmes } from '../echt/werkspul';
import type { JSX } from 'react';

export default {
  // "de dunschiller": the vegetable peeler — a Dutch swivel peeler lying on a slant: a round orange handle with
  // a hanging hole, a steel neck, and the blade frame with its long slot; a curl of potato peel lies beside it.
  'w.dunschiller': () => schilmes(),
} as Record<string, () => JSX.Element>;
