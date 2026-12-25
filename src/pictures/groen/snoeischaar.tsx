import { snoeischaar } from '../echt/tangen';
import type { JSX } from 'react';

export default {
  // "de snoeischaar": the pruning shears — big hand shears lying diagonally: a curved steel cutting
  // blade and a dark hooked anvil at the top right, a bolt where they cross, two red handles with a
  // spring between them down to the bottom left.
  // On the intro card the shears close: the blade with its handle swings shut (three rounds: the tool at work).
  'w.snoeischaar': () => snoeischaar(),
} as Record<string, () => JSX.Element>;
