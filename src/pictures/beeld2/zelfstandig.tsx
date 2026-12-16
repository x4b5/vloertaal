import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';
import { Bust } from '../bust';

/** The machine of "de begeleider" (top8/begeleider.tsx): its body and the control panel. */
function Machine() {
  return (
    <g>
      <path d="M30 22L38 14H86L78 22Z" fill={PAL.mist} />
      <path d="M78 22L86 14V90L78 98Z" fill={PAL.slate} />
      <Shade color={PAL.steel} opacity={1} at={[84, 60, 8, 40]}>
        <rect x="30" y="22" width="48" height="76" rx="2" fill={PAL.mist} />
      </Shade>
      <rect x="36" y="28" width="36" height="30" rx="3" fill={PAL.slate} />
      <rect x="40" y="32" width="18" height="10" rx="1.6" fill={PAL.ice} />
      <circle cx="45" cy="50" r="4" fill={PAL.ok} />
      <circle cx="58" cy="50" r="4" fill={PAL.red} />
      <circle cx="66" cy="38" r="3.4" fill={PAL.yellow} />
      <Shine d="M33 64V88" width={2.6} opacity={0.6} />
    </g>
  );
}

/** A person who is not there: the outline of a bust (head and shoulders), dashed (the families'
 *  code for "not there", docs/tekenstijl.md), placed like `Bust`. */
function Empty({ x, y, scale }: { x: number; y: number; scale: number }) {
  const w = 3 / scale;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(-60 -134)`} fill={PAL.line} fillOpacity={0.16} stroke={PAL.line} strokeWidth={w} strokeDasharray={`${6 / scale} ${5 / scale}`} strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 134L15.5 117Q17.5 104 31 100L50 94H70L89 100Q102.5 104 104.5 117L106 134" />
      <path d="M42 58C42 42 49 34 60 34C71 34 78 42 78 58V66C78 77 70 85 60 87C50 85 42 77 42 66Z" />
    </g>
  );
}

export default {
  // "zelfstandig": on your own (without help) — the scene of "de begeleider", without the guide:
  // Jada starts the machine herself, her finger on the green button, pleased; where Henk stood,
  // only a dashed outline (not there). A memory picture ('hook'): the same template as de
  // begeleider, only the guide is gone.
  'w.zelfstandig': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(-10 0)">
        <Machine />
      </g>
      <Empty x={93} y={128} scale={0.54} />
      <Bust who="jada" x={52} y={128} scale={0.56} expr="pleased" bold reach={[{ side: 'l', pose: 'press', x: 38, y: 72, rotate: 4, scale: 0.46, mirror: true, elbow: [24, 98] }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
