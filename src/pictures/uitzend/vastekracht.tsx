import type { JSX } from 'react';
import { PAL, Shade } from '../kit';
import { Bust } from '../bust';

export default {
  // "de vaste kracht": the permanent worker (a worker employed by the hirer itself) — Jada, glad,
  // holds up her contract with a closed padlock on it (it is fixed, permanent).
  'w.vastekracht': () => (
    <g strokeLinejoin="round">
      <Bust who="jada" x={40} y={130} scale={0.86} expr="joy"
        reach={[{ side: 'r', x: 84, y: 112, rotate: 2, scale: 0.6, pose: 'vel', elbow: [92, 134], hold: (
          <g transform="translate(-6 0) rotate(7 92 66)">
            <rect x="72" y="34" width="42" height="56" rx="3" fill={PAL.mist} transform="translate(1.8 2.8)" />
            <Shade color={PAL.paperShade} opacity={1} at={[116, 60, 7, 40]}>
              <rect x="72" y="34" width="42" height="56" rx="3" fill={PAL.paper} />
            </Shade>
            <path d="M78 41H102M78 47H108" stroke={PAL.line} strokeWidth="2.6" strokeLinecap="round" />
            {/* The padlock, closed */}
            <g transform="translate(0 -5)">
            <path d="M85 68V62A8 8 0 0 1 101 62V68" fill="none" stroke={PAL.steel} strokeWidth="4.2" />
            <rect x="81" y="66" width="24" height="18" rx="3" fill={PAL.yellow} />
            <circle cx="93" cy="74" r="2.8" fill={PAL.ink} />
            </g>
          </g>
        ) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
