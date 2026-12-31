import { Ground, r1, type Pt } from '../kit';
import { draai } from '../mens/hand';
import { Veegt } from '../mens/meet';
import clips from '../mens/clips.json';
import type { JSX } from 'react';

/** The scrubbing brush from the point `p` in the near fist, at the angle `h`, down to the floor: blue handle, blue back, white bristles. */
const schrobber = (p: Pt, h: number, grond: number, op: number) => {
  const l = (grond - 8 - p[1]) / Math.sin((h * Math.PI) / 180);
  const kop: Pt = [p[0] + Math.cos((h * Math.PI) / 180) * l, grond - 8];
  const van = draai([-op, 0], h);
  return (
    <>
      <path d={`M${r1(p[0] + van[0])} ${r1(p[1] + van[1])}L${r1(kop[0])} ${r1(kop[1])}`} stroke="#2c7fc0" strokeWidth="2.4" strokeLinecap="round" />
      <g transform={`translate(${r1(kop[0])} ${r1(kop[1])}) rotate(${r1((h - 60) * 0.2)})`}>
        <path d="M-11 2H13L14 8.4H-12Z" fill="#eef3f5" />
        <path d="M-8 3L-8.6 8M-4 3L-4.3 8M0 3V8M4 3L4.3 8M8 3L8.6 8M11 3L12 8" stroke="#aebcc4" strokeWidth=".8" />
        <rect x="-12" y="-2.6" width="26" height="5.4" rx="1.6" fill="#2c7fc0" />
        <rect x="-12" y="-2.6" width="26" height="2" rx="1" fill="#6fb2e4" />
      </g>
    </>
  );
};

export default {
  // "de borstel": the brush — Jada scrubs the floor with a blue scrubbing brush on a long handle, both hands round the
  // handle; soap bubbles on the wet floor. The whole person shows how the brush is held and used.
  'w.borstel': () => (
    <g>
      <Ground cx={58} cy={106} rx={42} ry={3.6} />
      {([[92, 103, 3], [98, 101, 2.2], [86, 104.5, 1.8], [103, 104, 1.6]] as const).map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#ffffff" stroke="#9fd0ee" strokeWidth=".5" />)}
      <Veegt clip={clips.vegen} who="jada" x={26} y={62} ding={schrobber} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
