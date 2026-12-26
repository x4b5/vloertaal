import { meter } from '../echt/veertiende';
import type { JSX } from 'react';


export default {
  // "de multimeter": the multimeter — a yellow-cased meter standing up, a dark screen with three green
  // bars, a big round rotary dial, and a red and a black test lead running to two upright probes.
  'w.multimeter': meter,
} as Record<string, () => JSX.Element>;
