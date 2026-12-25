import { rasp, kaasstuk } from '../echt/ambacht';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "raspen": to grate — a steel box grater standing up, rows of dark grating holes on its face and a black
  // handle on top; a yellow block of cheese is pushed down along the face and a heap of grated cheese lies at its foot.
  // On the intro card the cheese slides down the grater (three rounds: grating goes up and down again and again).
  'w.raspen': () => (
    <g strokeLinejoin="round">
      {rasp()}
      {/* The cheese block, pushed down along the face */}
      <Move kind="from" dy={-30}>
        {kaasstuk()}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
