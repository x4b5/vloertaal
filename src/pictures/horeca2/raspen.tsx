import { Strijkt } from '../film';
import { rasp, kaasstuk } from '../echt/ambacht';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "raspen": to grate — a steel box grater standing up, rows of dark grating holes on its face and a black
  // handle on top; a yellow block of cheese is pushed down along the face and a heap of grated cheese lies at its foot.
  // On the intro card the cheese slides down the grater (three rounds: grating goes up and down again and again).
  'w.raspen': () => (
    <g strokeLinejoin="round">
      {rasp()}
      {/* The cheese block, pushed down along the face */}
      <Strijkt dy={-20} n={4} ms={3000} zaag>
        {kaasstuk()}
        <Hand pose="rand" x={96} y={62} rotate={-84} scale={0.84} skin={SKIN.jada} sleeve={[PAL.white, PAL.paperShade]} arm={60} />
      </Strijkt>
    </g>
  ),
} as Record<string, () => JSX.Element>;
