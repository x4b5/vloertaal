import { moersleutel, openmachine } from '../echt/figspul';
import { Figure } from '../bust';
import type { JSX } from 'react';
import { Ground, PAL } from '../kit';

export default {
  // "de onderhoudsmonteur": the maintenance technician — Jada in blue overalls at a grey machine, her
  // spanner on the machine's gear and a red padlock hanging from her belt (to lock the machine off before she
  // works on it).
  'w.onderhoudsmonteur': () => {
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Ground cx={60} cy={104} rx={50} ry={4} />
        {/* The machine: side, front, its dark window with a gear */}
        {openmachine()}
        {/* The spanner on the machine's gear, and the arm that holds it */}
        <g transform="rotate(35 84 63)">{moersleutel()}</g>
        {/* Jada in her blue overalls, a lock on her belt */}
        <Figure who="jada" x={41} y={105} s={0.94} step={0.35} expr="neutral" gaze={[1, 0.8]} clothes={[PAL.blue, PAL.blueShade, PAL.blue, PAL.blueShade, PAL.blue, PAL.blueShade]} near={[[13, -58], [21, -62.500]]}
          wear={<>
            <path d="M-8.6 -51.6Q0 -49.4 8.8 -51.2" fill="none" stroke={PAL.slate} strokeWidth="2.6" />
            <path d="M-6 -48V-50.4Q-6 -53 -3 -53Q0 -53 0 -50.4V-48" fill="none" stroke={PAL.steel} strokeWidth="1.8" />
            <rect x="-7.6" y="-48.4" width="9.2" height="8" rx="1.4" fill={PAL.red} />
          </>} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
