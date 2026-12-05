import type { JSX } from 'react';
import { PAL, SKIN, Shade, Shine, limb } from '../kit';

const [SK, SKS] = SKIN.henk;

export default {
  // "de drukplek": the pressure sore — a client's leg lying on the mattress, seen from the side: the
  // leg in purple pyjama trousers stretched out from the left, the bare foot at the right end, toes up,
  // the heel resting on the mattress. Where the heel presses on it, a big round red spot with a light
  // ring round it.
  'w.drukplek': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The mattress */}
      <rect x="6" y="84" width="108" height="20" rx="3" fill={PAL.mist} />
      <rect x="6" y="84" width="108" height="6" rx="2" fill={PAL.paper} />
      {/* The leg in the pyjama trousers, lying: thigh (left) to the ankle */}
      <path d={limb([-10, 66], [70, 72], 30, 19)} fill={PAL.purple} />
      <path d={limb([-10, 74], [70, 76], 13, 9)} fill={PAL.purpleShade} />
      <path d="M12 58Q36 59 58 63" fill="none" stroke={PAL.purpleLight} strokeWidth="2.6" opacity=".8" />
      {/* The bare foot, toes up, the heel on the mattress */}
      <Shade color={SKS} opacity={1} at={[104, 60, 9, 40]}>
        <path d="M64 63Q74 61 80 54L90 34Q93 28 98 28Q104 29 104 35L101 58Q99 76 94 82Q89 87 80 86Q68 85 64 82Z" fill={SK} />
      </Shade>
      {/* The toes along the top */}
      {[[95, 28, 4.6], [101, 30, 3.8], [104.4, 34.6, 3.2]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={i ? SKS : SK} />
      ))}
      <path className="pic-fine" d="M82 58Q88 48 92 38" fill="none" stroke={SKS} strokeWidth="1.6" opacity=".7" />
      {/* The trouser hem at the ankle */}
      <path d={limb([64, 61], [66, 84], 7, 7)} fill={PAL.purpleShade} />
      {/* The red pressure spot on the heel */}
      <circle cx="84" cy="78" r="11" fill={PAL.redLight} />
      <circle cx="84" cy="78" r="7.4" fill={PAL.red} />
      <Shine d="M80.6 74.6Q81.6 73 83.4 72.6" width={2} opacity={0.7} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
