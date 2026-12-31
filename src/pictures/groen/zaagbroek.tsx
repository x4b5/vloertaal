import { zaagbroek } from '../echt/streng';
import type { JSX } from 'react';

export default {
  // "de zaagbroek": the chainsaw trousers — sturdy work trousers seen from the front: dark grey, with
  // thick orange protective panels down the front of both legs, a waistband with belt loops and a
  // pocket on the thigh.
  'w.zaagbroek': () => (
    <g>{zaagbroek()}</g>
  ),
} as Record<string, () => JSX.Element>;
