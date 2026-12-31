import { voorraadrek } from '../echt/eenendertigste';
import type { JSX } from 'react';

export default {
  // "de opslag": the storage (the place where the stock is kept) — the dry store: a steel rack of wire
  // shelves full of stock: sacks of flour at the top, tubs in the middle, tins at the bottom (food
  // stock, not the boxes of a warehouse rack).
  'w.opslag': voorraadrek,
} as Record<string, () => JSX.Element>;
