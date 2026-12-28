import type { JSX } from 'react';
import { ShakeHands } from '../schudden';
import { vastekracht } from '../echt/zesde';

export default {
  // "de vaste kracht": the permanent worker: his own contract, signed, without an end, and a hand from the boss.
  'w.vastekracht': () => vastekracht(<ShakeHands left="bram" right="henk" once />),
} as Record<string, () => JSX.Element>;
