import { Figure } from '../bust';
import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

export default {
  // "de onderhoudsmonteur": the maintenance technician — Jada in blue overalls at a grey machine, her
  // spanner on the machine's gear and a red padlock hanging from her belt (to lock the machine off before she
  // works on it).
  'w.onderhoudsmonteur': () => {
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Ground cx={60} cy={104} rx={50} ry={4} />
        {/* The machine: side, front, its dark window with a gear */}
        <path d="M104 40L110 35V98L104 104Z" fill={PAL.slate} />
        <path d="M66 40L72 35H110L104 40Z" fill={PAL.mist} />
        <rect x="66" y="40" width="38" height="64" rx="3" fill={PAL.steel} />
        <rect x="72" y="48" width="26" height="24" rx="2" fill={PAL.slateDark} />
        <circle cx="85" cy="60" r="7.5" fill="none" stroke={PAL.yellow} strokeWidth="4" strokeDasharray="3.2 2.6" />
        <circle cx="85" cy="60" r="5" fill={PAL.yellow} />
        <circle cx="85" cy="60" r="2" fill={PAL.slateDark} />
        <rect x="72" y="80" width="26" height="5" rx="2" fill={PAL.slate} />
        {/* The spanner on the machine's gear, and the arm that holds it */}
        <rect x="60" y="57" width="22" height="6" rx="2.5" fill={PAL.mist} />
        <path d="M80 54.5A8 8 0 1 1 80 65.5L82.5 63H90V57H82.5Z" fill={PAL.paper} />
        <Shine d="M64 58.6H76" width={1.6} opacity={0.9} />
        {/* Jada in her blue overalls, a lock on her belt */}
        <Figure who="jada" x={36} y={105} s={0.94} step={0.35} expr="neutral" clothes={[PAL.blue, PAL.blueShade, PAL.blue, PAL.blueShade, PAL.blue, PAL.blueShade]} near={[[17, -56], [27, -48.6]]}
          wear={<>
            <path d="M-8.6 -51.6Q0 -49.4 8.8 -51.2" fill="none" stroke={PAL.slate} strokeWidth="2.6" />
            <path d="M-6 -48V-50.4Q-6 -53 -3 -53Q0 -53 0 -50.4V-48" fill="none" stroke={PAL.steel} strokeWidth="1.8" />
            <rect x="-7.6" y="-48.4" width="9.2" height="8" rx="1.4" fill={PAL.red} />
          </>} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
