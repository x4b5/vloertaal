import type { JSX } from 'react';
import { vuilniswagen } from '../echt/voertuigen';

export default {
  // "de vuilniswagen": the bin lorry, the garbage truck — seen from the side, facing left: a light grey cab
  // with an orange beacon on its roof, a big round green body (the compactor) with a yellow stripe, and the
  // dark slanted loading hopper at the back; three wheels (not the red cab and grey box of "de vrachtwagen").
  // On the intro card the lorry drives in from the right and stops: once, slowly.
  'w.vuilniswagen': vuilniswagen,
} as Record<string, () => JSX.Element>;
