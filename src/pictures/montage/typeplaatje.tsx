import { plaatOpMotor } from '../echt/veertiende';
import type { JSX } from 'react';


export default {
  // "het typeplaatje": the rating plate — the front of a blue machine housing in a slanted view, with a
  // big silver plate on it: four rivets, dark text lines and a small barcode.
  'w.typeplaatje': plaatOpMotor,
} as Record<string, () => JSX.Element>;
