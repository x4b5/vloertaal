import type { JSX } from 'react';
import { trappen } from '../echt/dieren';

export default {
  // "trappen": to kick (an animal kicks) — a chestnut horse from the side, its head down, kicks out
  // backwards with one hind leg; short lines burst from the hoof. Do not stand behind a horse.
  'w.trappen': trappen,
} as Record<string, () => JSX.Element>;
