import { oudeBank } from '../echt/thuis';
import type { JSX } from 'react';

export default {
  // "het grofvuil": the bulky waste (big things, like a sofa) — an old two-seat sofa in terracotta, a little from
  // the right, put out on the street: one seat cushion lifted and torn (a light tear), one leg broken off so it
  // leans, and a dark shade under it.
  'w.grofvuil': () => <g transform="rotate(-4.500 78 96)">{oudeBank()}</g>,
} as Record<string, () => JSX.Element>;
