import { lekkeband } from '../echt/vierde';
import type { JSX } from 'react';

export default {
  // "de lekke band": the flat tyre — the whole bicycle, its front tyre flat on the ground, the air puffing out.
  'w.lekkeband': lekkeband,
} as Record<string, () => JSX.Element>;
