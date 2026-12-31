import { schap } from '../echt/ruimtes';
import type { JSX } from 'react';

export default {
  // "het schapkaartje": the shelf label (the price card on the shelf) — close up: the dark front strip of
  // a shelf with a big yellow price card clipped in it (a thick dark price bar, grey text lines and a
  // small barcode, no digits), and the bottoms of the tins standing on the shelf above it. A thing: it
  // stays still.
  'w.schapkaartje': schap,
} as Record<string, () => JSX.Element>;
