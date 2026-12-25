import { batterij } from '../echt/dagelijks';
import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

export default {
  // "de batterij": the battery — a big round AA battery lying at a slant, rising to the right: a dark body,
  // a yellow cap at the plus end with its steel nub, and a yellow lightning bolt on the body.
  'w.batterij': batterij,
} as Record<string, () => JSX.Element>;
