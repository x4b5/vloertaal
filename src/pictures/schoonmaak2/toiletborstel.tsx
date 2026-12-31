import { wcborstel } from '../echt/slotronde3';
import type { JSX } from 'react';

export default {
  // "de toiletborstel": the toilet brush — a white round holder on the floor, the brush lifted half out
  // of it and leaning: a long blue handle and the round grey bristle head just above the rim.
  'w.toiletborstel': () => wcborstel(),
} as Record<string, () => JSX.Element>;
