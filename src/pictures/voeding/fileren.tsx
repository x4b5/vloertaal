import { fileren } from '../echt/huisraad';
import type { JSX } from 'react';

export default {
  // "fileren": to fillet (to cut fish or meat into flat pieces) — a silver fish on a board, its flat
  // orange fillet peeled up off its back at the tail end; a long thin filleting knife slides in between.
  // On the intro card the knife slides along the fish under the fillet (three rounds: work you do
  // again and again).
  'w.fileren': fileren,
} as Record<string, () => JSX.Element>;
