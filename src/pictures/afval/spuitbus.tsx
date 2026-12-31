import { spuitnevel } from '../echt/veertiende';
import { aerosol, spuitkop } from '../echt/slotronde2';
import type { JSX } from 'react';
import { Hand, PAL, r1, SKIN } from '../kit';
import { Film } from '../film';
import { recht, zacht } from '../gang';

export default {
  // "de spuitbus": the spray can — a tall purple aerosol can with a steel dome and a white nozzle cap on top, a
  // light band round it; a small cloud of spray dots in front of the nozzle shows what it is.
  // On the intro card: the spray puffs out of the nozzle to the left, three rounds.
  'w.spuitbus': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(0 14) scale(1 .9)">
        {/* The finger pushes the cap down; as long as it is down it sprays */}
        <Film ms={3200} draw={(t) => {
          const duw = zacht(t, 0.16, 0.26) - zacht(t, 0.46, 0.56) + zacht(t, 0.66, 0.76);
          const mist = t > 0.72 ? recht(t, 0.72, 0.9) : t > 0.22 && t < 0.56 ? recht(t, 0.22, 0.4) : 0;
          const ver = 1 - zacht(t, 0, 0.14);
          return (
            <>
              {mist > 0 && <g opacity={t < 0.56 ? r1((1 - recht(t, 0.46, 0.56)) * 10) / 10 : 1} transform={`translate(51 ${r1(20 + 2 * duw)}) scale(${r1((0.25 + 0.75 * mist) * 100) / 100}) translate(-51 -20)`}>{spuitnevel()}</g>}
              <g transform={`translate(0 ${r1(2 * duw)})`}>{spuitkop()}</g>
              {aerosol()}
              <Hand pose="press" x={r1(83 + 6 * ver)} y={r1(-13 + 2 * duw - 10 * ver)} rotate={-148} scale={0.86} skin={SKIN.henk} sleeve={[PAL.navy, PAL.navyShade]} arm={60} />
            </>
          );
        }} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
