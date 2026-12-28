import { luisblad, wesplijf, wesppoten, wespvlerk1, wespvlerk2 } from '../echt/groei';
import type { JSX } from 'react';
import { r1 } from '../kit';
import { Film } from '../film';
import { pose } from '../gang';

export default {
  // "de sluipwesp": the parasitic wasp — a big slender black wasp with clear wings and long antennae
  // bends its long abdomen down and stings its tip into a green aphid on a leaf (it lays its egg in it).
  // On the intro card: the wasp flies in from the top left to the aphid. Once, slowly.
  'w.sluipwesp': () => (
    <g>
      {luisblad()}
      {/* She flies up, hangs in the air and comes down on the louse; the wings are still when she sits */}
      <Film ms={3600} draw={(t) => {
        const [x, y, d] = pose(t, [0, { p: [-70, -20, 14] }], [0.36, { p: [-20, -26, 6] }], [0.5, { p: [-17, -22, 8] }], [0.62, { p: [-18, -25, 6] }], [0.9, { p: [0, 0, 0] }], [1, { p: [0, 0, 0] }]).p;
        const slag = t < 0.92 ? Math.sin(t * 150) : 0;
        return (
          <g transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(d)} 54 45)`}>
            {wesppoten()}
            <g transform={`rotate(${r1(26 * slag)} 53 44)`}>{wespvlerk1()}</g>
            <g transform={`rotate(${r1(-20 * slag)} 55 46)`}>{wespvlerk2()}</g>
            {wesplijf()}
          </g>
        );
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
