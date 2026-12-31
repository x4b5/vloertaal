import { Onderarm } from '../mens/hand';
import { JADA } from '../vak/delen';
import { startdop, startkast } from '../echt/slotronde4';
import { type JSX } from 'react';
import { r1 } from '../kit';
import { Film } from '../film';
import { zacht } from '../gang';

export default {
  // "de startknop": the start button — the green sibling of the emergency stop: one big green push
  // button, a low cap with a domed top in a dark collar, alone on a steel button box.
  // On the intro card the green button is pushed down into its collar.
  // Once and slowly (the machine is switched on: it happens once).
  'w.startknop': () => (
    <g transform="translate(12 30) scale(.72)">
      {startkast()}
      {/* Pushed in, it lights up and comes back */}
      <Film ms={2600} draw={(t) => {
        const duw = zacht(t, 0.2, 0.34) - zacht(t, 0.5, 0.68);
        return (
          <>
            {t > 0.3 && t < 1 && <ellipse cx="61.500" cy="50" rx="36" ry="18" fill="#7bf0a4" opacity={r1((1 - zacht(t, 0.7, 1)) * 4) / 10} />}
            <clipPath id="startdop-in"><path d="M0 0H120V53A26 10.300 0 0 1 35.500 53H0Z" /></clipPath>
            <g clipPath={duw > 0 ? 'url(#startdop-in)' : undefined}><g transform={`translate(0 ${r1(7 * duw)})`}>{startdop()}</g></g>
            <g transform={`translate(0 ${r1(7 * duw - 16 * (1 - zacht(t, 0.04, 0.2)))})`}><g transform="translate(61 29) scale(2.3) translate(-61 -37)"><Onderarm v="druk" x={39} y={6} rotate={150} scale={0.9} el={[10, -50]} {...JADA} /></g></g>
          </>
        );
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
