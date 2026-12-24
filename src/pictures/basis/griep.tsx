import type { JSX } from 'react';
import { Motion, PAL, Shade } from '../kit';
import { Bust } from '../bust';

const MUG = (
  <g>
    <Shade color={PAL.redShade} opacity={1} at={[68, 102, 5, 14]}>
      <rect x="45" y="87" width="22" height="24" rx="4" fill={PAL.red} />
    </Shade>
    <ellipse cx="56" cy="87.6" rx="10" ry="2.4" fill={PAL.brown} />
  </g>
);

export default {
  // "de griep": the flu — Bram, tired and pale, sits wrapped in a thick purple blanket and shivers (blue
  // shiver lines on both sides); both his hands lie round a mug of hot tea before his chest, the forearms
  // coming out from under the blanket (the owner, 24 December 2026: the mug was not held properly).
  'w.griep': () => (
    <g strokeLinejoin="round">
      <Bust who="bram" x={56} y={122} scale={0.78} emotion="sick" bare trui={[PAL.blue, PAL.blueShade]} reach={[
        { side: 'l', pose: 'side', x: 41, y: 111, rotate: 12, scale: 0.5, elbow: [26, 126], hold: MUG, keep: true },
        { side: 'r', pose: 'side', x: 71, y: 111, rotate: -12, scale: 0.5, mirror: true, elbow: [86, 126] },
      ]} />
      {/* The blanket: over his shoulders and arms, open at the front where his hands come out */}
      <Shade color={PAL.purpleShade} opacity={1} at={[96, 108, 12, 34]}>
        <path d="M17 122L16.4 102Q18 84 36 76Q37 92 41 97Q33 106 34 122ZM95 122L95.6 102Q94 84 76 76Q75 92 71 97Q79 106 78 122Z" fill={PAL.purple} />
      </Shade>
      <path d="M36 77Q37 92 41 97Q33 106 34 121M76 77Q75 92 71 97Q79 106 78 121" fill="none" stroke={PAL.purpleShade} strokeWidth="3" strokeLinecap="round" />
      {/* Shivering */}
      <Motion x={20} y={52} dir={180} spread={60} n={3} len={7} gap={6} color={PAL.sky} width={3.2} />
      <Motion x={92} y={52} dir={0} spread={60} n={3} len={7} gap={6} color={PAL.sky} width={3.2} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
