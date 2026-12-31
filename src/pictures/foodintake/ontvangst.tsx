import { ontvangst } from '../echt/loods';
import type { JSX } from 'react';

export default {
  // "de ontvangst": goods in (the place where deliveries come in and are checked) — the loading-dock
  // door, its roller shutter up and the yellow-and-black bumpers at its foot, a pallet of boxes just
  // come in through it, and the blue tick: here the delivery is checked.
  'w.ontvangst': ontvangst,
} as Record<string, () => JSX.Element>;
