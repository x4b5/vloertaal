import type { JSX } from 'react';
import { Fietst } from '../common/cyclist';
import { fietsRood } from '../echt/fietszij';

export default {
  // "de fietser": the cyclist — Amina riding a red city bike to the right, seen from the side: leaning a
  // little forward, her hands on the handlebar, her feet on the pedals.
  // Moves: she rides in from the left, pedalling, and stops where she is drawn.
  'w.fietser': () => <Fietst who="amina" fiets={fietsRood} />,
} as Record<string, () => JSX.Element>;
