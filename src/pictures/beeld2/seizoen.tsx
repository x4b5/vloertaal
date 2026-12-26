import type { JSX } from 'react';
import { seizoen } from '../echt/vijfde';

export default {
  // "het seizoen": the season (the weeks with a lot of work in the field): the tree full of apples, full crates.
  'w.seizoen': seizoen,
} as Record<string, () => JSX.Element>;
