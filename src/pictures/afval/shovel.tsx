import type { JSX } from 'react';
import { shovel } from '../echt/machines';


export default {
  // "de shovel": the wheel loader — a big yellow wheel loader from the side, facing left: the wide
  // steel bucket down on the ground in front, the two lift arms, the cab with its big windows in the
  // middle, the engine at the back and four huge black tyres (two seen).
  // On the intro card the wheel loader drives in from the right (it faces left) and stops. Once and slowly (it drives in and stops: it happens once).
  'w.shovel': shovel,
} as Record<string, () => JSX.Element>;
