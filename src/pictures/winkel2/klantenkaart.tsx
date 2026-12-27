import { spaarkaart } from '../echt/negenentwintigste';
import type { JSX } from 'react';
import { PAL } from '../kit';

export default {
  // "de klantenkaart": the customer card (a card to save points) — a purple plastic card on a key ring,
  // with a big yellow star (the shop's points) and a row of five point dots, three of them filled.
  // No chip, no bank stripe: so it is not the bank card of "pinnen". A thing: it stays still.
  'w.klantenkaart': () => (
    <g strokeLinejoin="round">
      {/* The key ring: behind the card, then its front half through the hole */}
      <circle cx="20" cy="39.8" r="10" fill="none" stroke={PAL.steel} strokeWidth="3.2" />
      <g transform="rotate(-10 62 64)">
        {spaarkaart()}
      </g>
      <path d="M24.3 48.8A10 10 0 0 1 10 39.8" fill="none" stroke={PAL.steel} strokeWidth="3.2" strokeLinecap="round" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
