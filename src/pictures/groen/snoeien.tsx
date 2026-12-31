import { pakt } from '../mens/meet';
import { Strijkt } from '../film';
import { snoeistruik, snoeitak, takkenmes, takkenschaar } from '../echt/eenendertigste';
import type { JSX } from 'react';
import { Figure } from '../bust';
import { diep } from '../hand';
import { Ground, Move, SKIN } from '../kit';

/** The bolt of the loppers: the blades lie to the left, round the shoot. */
const PX = 56;
const PY = 50.5;
const VINGERS = 'M11 -65.2L11.5 -62.2M13 -65.6L13.5 -62.500M15 -65.700L15.400 -62.900M16.900 -65.400L17.200 -63.100';

/** Her hand round the upper handle of the loppers: we see its back. */
const SCHAAR = pakt('jada', 'rug', [14, -56], 180, false, 1.2);

export default {
  // "snoeien": to prune — a garden shrub with one long shoot; Jada stands beside it with long loppers,
  // a hand round each handle, the blades round the shoot; the top that was cut off lies on the ground.
  // On the intro card the blade closes, then the top falls off the shoot onto the ground (once: a
  // story with an end).
  'w.snoeien': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={96} cy={108} rx={19} ry={3} />
      {snoeistruik()}
      {/* The cut-off top: it falls from the shoot and lies on the ground */}
      <Move kind="drop" dx={-9} dy={-62} once>
        <Move kind="tip" turn={-55} at={[56, 106]}>{snoeitak()}</Move>
      </Move>
      <Figure who="jada" x={97} y={108} s={0.98} step={0.35} left expr="neutral" gaze={[1, 0.4]} hand={false} near={[[2, -65], SCHAAR.pols]} far={[[12, -58], [13.500, -63]]}>
        <g transform={`translate(${(97 - PX) / 0.98} ${(PY - 108) / 0.98}) scale(-1.02 1.02)`}>
          {takkenschaar()}
          <Strijkt zaag n={2} ms={1300} turn={-24}>{takkenmes()}</Strijkt>
        </g>
        {/* The fingers of her far hand, round the upper handle */}
        <path d={VINGERS} stroke={diep(SKIN.jada[1])} strokeWidth="2.5" />
        <path d={VINGERS} stroke={SKIN.jada[1]} strokeWidth="1.9" />
        {SCHAAR.hand}
      </Figure>
    </g>
  ),
} as Record<string, () => JSX.Element>;
