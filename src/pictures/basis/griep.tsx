import type { JSX } from 'react';
import { Motion, PAL, SKIN, Shade } from '../kit';
import { MokInHanden } from '../handen';
import { Bust } from '../bust';

export default {
  // "de griep": the flu — Bram, tired and pale, sits wrapped in a thick purple blanket and shivers (blue
  // shiver lines on both sides); both his hands lie round a mug of hot tea before his chest, the forearms
  // coming out from under the blanket (the owner, 24 December 2026: the mug was not held properly).
  'w.griep': () => (
    <g strokeLinejoin="round">
      <Bust who="bram" x={58} y={120} scale={0.8} emotion="sick" bare trui={[PAL.blue, PAL.blueShade]} />
      {/* One blanket round his neck, shoulders and arms, open at the front where his hands come out */}
      <Shade color={PAL.purpleShade} opacity={1} at={[98, 108, 12, 34]}>
        <path d="M16 120Q14 94 34 86Q41 82 45 77Q50 90 58 91Q66 90 71 77Q75 82 82 86Q102 94 100 120H82L70 98Q58 104 46 98L34 120Z" fill={PAL.purple} />
      </Shade>
      <path d="M45 77Q49 91 58 92Q67 91 71 77M46 98L34 119.4M70 98L82 119.4" fill="none" stroke={PAL.purpleShade} strokeWidth="2.6" strokeLinecap="round" />
      <MokInHanden x={58} y={108} s={0.86} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} elbow={[28, 16]} />
      
      {/* Shivering */}
      <Motion x={20} y={50} dir={180} spread={60} n={3} len={7} gap={6} color={PAL.sky} width={3.2} />
      <Motion x={98} y={50} dir={0} spread={60} n={3} len={7} gap={6} color={PAL.sky} width={3.2} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
