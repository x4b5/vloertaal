import { machinelamp } from '../echt/signaal';
import type { JSX } from 'react';
import { Motion, PAL } from '../kit';
import { Film } from '../film';

export default {
  // "knipperen": a light flashing — the amber warning lamp on top of a machine, lit, with flash lines
  // all round it. The machine is only its top: a grey housing with a small control panel. Still, no
  // blinking (the owner's rule: nothing in a picture flashes).
  'w.knipperen': () => (
    <Film ms={4000} draw={(t) => {
      const aan = (t * 5) % 1 > 0.5 || t >= 1;
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {machinelamp(aan)}
          {/* The flash lines */}
          {aan && <>
            <Motion x={60} y={48} dir={180} spread={64} n={3} len={11} gap={26} color={PAL.yellow} width={4.2} />
          <Motion x={60} y={48} dir={0} spread={64} n={3} len={11} gap={26} color={PAL.yellow} width={4.2} />
          <Motion x={60} y={46} dir={-90} spread={0} n={1} len={9} gap={24} color={PAL.yellow} width={4.2} />
          </>}
        </g>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
