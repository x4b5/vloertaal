import { zaklamp } from '../echt/dagelijks';
import type { JSX } from 'react';
import { Ground, Move, PAL, Shade, Shine } from '../kit';

export default {
  // "de zaklamp": the torch, the flashlight — a big dark torch, slightly slanted: a ribbed grip with a
  // yellow switch, a wide steel head with its lit glass on the right, and a wide yellow beam of light
  // shining out of it.
  // Once: the torch goes on (the beam fades in).
  'w.zaklamp': zaklamp,
} as Record<string, () => JSX.Element>;
