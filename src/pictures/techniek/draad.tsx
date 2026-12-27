import type { JSX } from 'react';
import { draadbos } from '../echt/eenendertigste';

export default {
  // "de draad": the electric wire — a coil of thin blue wire, tied together; one end comes out in front
  // and is stripped, the bright copper core showing.
  'w.draad': draadbos,
} as Record<string, () => JSX.Element>;
