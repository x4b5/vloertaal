import type { JSX } from 'react';
import { Ground, Hand, PAL, r1, SKIN } from '../kit';
import { Film } from '../film';

export default {
  // "het laken": the sheet (on a bed) — round 8, 5 December 2026: a hand spreads a white sheet over
  // a bare blue mattress on a low wooden bed base: the back half is covered already, the front edge of
  // the sheet still billows up in a wave, folding over, the hand holding it; motion lines. No pillow or
  // duvet (that is "opmaken"). Before, the sheet already on: it read as a mattress or a box.
  'w.laken': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={58} cy={106} rx={54} ry={4} />
      {/* The bed: the headboard on the left, the frame with its legs, the bare mattress */}
      <path d="M11 98H17V107H11ZM102 98H108V107H102Z" fill={PAL.woodShade} />
      <path d="M4 40Q4 36 8 35L18 31Q22 30 22 34V72L12 104H4Z" fill={PAL.wood} />
      <path d="M12 38L22 33.6V72L12 104Z" fill={PAL.woodShade} />
      <path d="M12 92H112V101H12Z" fill={PAL.wood} />
      <path d="M12 74L24 58H104L112 74Z" fill="#a9d4ea" />
      <path d="M12 74H112V90Q112 93 109 93H12Z" fill={PAL.sky} />
      <path d="M12 74H112V77H12Z" fill="#7cc3ea" />
      {/* The pillow at the head */}
      <path d="M15 68Q14 60 21 57Q30 55 39 58Q43 62 40 70Q37 74 28 73.6Q18 74 15 68Z" fill="#f4f7f9" stroke="#c3cfd7" strokeWidth="1.1" />
      <path className="pic-fine" d="M18 70Q26 71 38 69.6M20 61Q24 64 23 67M37 61Q34 64 35.6 67" fill="none" stroke={PAL.line} strokeWidth="1.4" />
      {/* The white sheet: it lies on the mattress already by the pillow, hangs over the side and billows up to the
          two hands at the foot end */}
      <Film ms={4000} draw={(t) => <g transform={`rotate(${r1(-5 * Math.sin(t * Math.PI * 4))} 46 74)`}>
      <path d="M50 58C62 54 70 30 88 24Q97 21 105 24L112 38C104 40 100 52 92 66Z" fill="#dbe3e9" />
      <path d="M47 76C62 73 70 47 86 38Q98 33 113 38C108 56 106 72 101 88Q96 84 91 88Q86 92 80 88Q74 84 68 88Q62 92 57 88Q52 85 47 88Z" fill="#fafbfc" stroke="#c3cfd7" strokeWidth="1.1" />
      <path d="M50 58C62 54 70 30 88 24Q97 21 105 24L113 38Q98 33 86 38C70 47 62 73 47 76Z" fill="#eef2f5" stroke="#c3cfd7" strokeWidth="1" />
      <path d="M96 38C88 54 82 70 80 87M106 38.6C100 54 95 70 91.6 86M84 41C74 56 68 72 67 86M72 51C64 64 58 74 57 86" fill="none" stroke="#c3cfd7" strokeWidth="2" opacity=".8" />
      <path d="M94 26C80 34 70 52 60 66" fill="none" stroke="#cdd8df" strokeWidth="2" />
      {/* The two hands that shake it out */}
      <Hand pose="pinch" x={114} y={13} rotate={-128} scale={0.5} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={40} />
      <Hand pose="pinch" x={123} y={27} rotate={-128} scale={0.56} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={40} />
      </g>} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
