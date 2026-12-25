import { ijzerzaag } from '../echt/huishoud';
import type { JSX } from 'react';

export default {
  // "de ijzerzaag": the hacksaw — a red square-cornered frame, a thin steel blade with fine teeth
  // stretched along its bottom between the posts, a wing nut at the front and a dark pistol grip.
  // On the intro card it saws once along its blade: a pull back, then a push forward.
  'w.ijzerzaag': ijzerzaag,
} as Record<string, () => JSX.Element>;
