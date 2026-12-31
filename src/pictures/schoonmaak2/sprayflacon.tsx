import { Onderarm, omDing } from '../mens/hand';
import { JADA } from '../vak/delen';
import { sproeifles, sproeimist, sproeitrekker } from '../echt/veertiende';
import type { JSX } from 'react';
import { r1 } from '../kit';
import { Film } from '../film';
import { recht, zacht } from '../gang';

export default {
  // "de sprayflacon": the spray bottle — a blue plastic bottle with a white trigger head, its nozzle to the
  // right, a dark trigger under it; a fan of fine mist comes out of the nozzle.
  // Three rounds: the mist sprays out of the nozzle (its use).
  'w.sprayflacon': () => (
    <Film ms={3200} draw={(t) => {
      // The trigger is pulled, then the mist comes; it lets go and pulls again
      const trek = zacht(t, 0.1, 0.22) - zacht(t, 0.4, 0.54) + zacht(t, 0.66, 0.78);
      const mist = t > 0.74 ? recht(t, 0.74, 0.92) : t > 0.18 && t < 0.52 ? recht(t, 0.18, 0.34) : 0;
      const weg = t < 0.52 ? 1 - recht(t, 0.4, 0.52) : 1;
      return (
        <>
          <g transform={`rotate(${r1(17 * trek - 17)} 59 26)`}>{sproeitrekker()}</g>
          {sproeifles()}
          <Onderarm v="spuit" {...omDing('spuit', [48, 42], 90, 1.1)} scale={1.1} el={[-20, 120]} {...JADA} />
          {mist > 0 && <g opacity={r1(weg * 10) / 10} transform={`translate(82.500 20.500) scale(${r1((0.25 + 0.75 * mist) * 100) / 100}) translate(-82.500 -20.500)`}>{sproeimist()}</g>}
        </>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
