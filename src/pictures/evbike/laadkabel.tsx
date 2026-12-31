import { laadsnoer } from '../echt/twaalfde';
import type { JSX } from 'react';

export default {
  // "de laadkabel": the charging cable — a thick dark cable on the ground with a Type 2 plug at both
  // ends (one for the post, one for the car), their round faces with the flat top and seven holes.
  'w.laadkabel': () => laadsnoer(),
} as Record<string, () => JSX.Element>;
