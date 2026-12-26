import { kapje } from '../echt/zorgding';
import { kwartsstof } from '../echt/achtste';
import type { JSX } from 'react';

export default {
  // "het kwartsstof": the quartz dust — Bram grinds a concrete kerb with a dust mask on; a cloud of fine grey
  // dust comes from the cut. On the intro card the dust keeps blowing out of the cut (three rounds).
  'w.kwartsstof': () => kwartsstof(kapje()),
} as Record<string, () => JSX.Element>;
