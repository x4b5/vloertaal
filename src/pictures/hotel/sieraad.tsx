import { gouden } from '../echt/veertiende';
import type { JSX } from 'react';

export default {
  // "het sieraad": a piece of jewellery (round 8, 5 December 2026) — loose and big, no cushion: a gold
  // ring standing up with a clear stone on top, glinting, and round it a thin gold necklace lying in
  // a wide curve with a red drop pendant at the bottom. Before, both on a purple cushion: it read as a bag.
  'w.sieraad': () => gouden(),
} as Record<string, () => JSX.Element>;
