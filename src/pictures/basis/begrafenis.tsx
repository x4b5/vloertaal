import { rouwkrans } from '../echt/slotronde';
import type { JSX } from 'react';

export default {
  // "de begrafenis": the funeral — a round wreath of dark green leaves with white flowers, a purple ribbon hanging
  // from its bottom, on a low wooden stand, and a lit white candle beside it. Calm, nothing dark.
  'w.begrafenis': () => rouwkrans(),
} as Record<string, () => JSX.Element>;
