import { ankeroog, karabiner } from '../echt/spulletjes';
import type { JSX } from 'react';

export default {
  // "het ankerpunt": the anchor point — on a tiled roof, a steel anchor bolted to the roof: a base plate,
  // a short post and a big round eye on top. The orange carabiner of a red safety line is clipped
  // through the eye, and the line runs up and away to the worker.
  'w.ankerpunt': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {ankeroog()}
      {karabiner()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
