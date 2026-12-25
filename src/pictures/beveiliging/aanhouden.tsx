import type { JSX } from 'react';
import { JAS } from '../leven/vreemde';
import { PAL } from '../kit';
import { Bust, StrangerBust } from '../bust';

export default {
  // "aanhouden": to hold someone (until the police come) — Henk, the guard in his navy uniform (right),
  // holds a man in a dark jumper (left; the stranger, StrangerBust) firmly by the upper arm; a blue police light
  // (top left) says the police are on their way.
  // On the intro card Henk's hand comes to the person's arm and takes hold. Once (it happens once).
  'w.aanhouden': () => {
    return (
      <g strokeLinejoin="round">
        {/* The police light: the police are coming */}
        <path d="M22 8V12M12 14L15 17M32 14L29 17" stroke={PAL.sky} strokeWidth="3" strokeLinecap="round" />
        <path d="M14 30V24Q14 17 22 17Q30 17 30 24V30Z" fill={PAL.sky} />
        <path d="M23 17Q30 18 30 24V30H23Z" fill={PAL.skyShade} />
        <rect x="11" y="29" width="22" height="6" rx="2" fill={PAL.slate} />
        {/* The person he holds: a stranger, not one of the cast */}
        <StrangerBust x={38} y={124} scale={0.64} emotion="worried" trui={JAS} />
        {/* Henk, the guard: his arm from his own shoulder, his hand round the person's upper arm */}
        <Bust who="henk" x={88} y={122} scale={0.62} expr="neutral" bold reach={[{ side: 'l', mirror: true, pose: 'grip', x: 64, y: 107, rotate: -84, scale: 0.52, elbow: [86, 114], move: { kind: 'from', dx: 16, once: true } }]} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
