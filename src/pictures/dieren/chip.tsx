import type { JSX } from 'react';
import { Ground, Hand, PAL, SKIN } from '../kit';
import { Hond } from '../echt/dieren';

export default {
  // "de chip": the microchip — the brown dog stands facing left; a hand holds a chip reader over the
  // back of its neck. Under the skin there lies the tiny chip (a capsule), waves go up from it to the
  // reader, and the reader's screen shows a tick (found). No numbers on the screen.
  'w.chip': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={62} cy={104} rx={38} ry={4} />
      <Hond x={64} y={104} s={0.86} flip />
      {/* The chip under the skin */}
      <rect x="51" y="57" width="10" height="4.6" rx="2.3" fill={PAL.slate} transform="rotate(-10 56 59.3)" />
      <path d="M53 58.2H58" stroke={PAL.steel} strokeWidth="1.3" transform="rotate(-10 56 59.3)" />
      {/* The waves from the chip up to the reader */}
      <path d="M53 52Q57.6 49 62.2 52M50 47.6Q57.6 43 65.2 47.6" fill="none" stroke={PAL.sky} strokeWidth="2.4" />
      {/* The reader, held over the neck: its body with the screen (a tick: found), the handle */}
      <rect x="44" y="28" width="30" height="16" rx="2" fill={PAL.blue} />
      <rect x="66" y="28" width="8" height="16" rx="1.6" fill={PAL.blueShade} />
      <rect x="48" y="31.4" width="15" height="9.2" rx="1" fill={PAL.ice} />
      <path d="M51.4 36L54 38.6L59.2 33.4" fill="none" stroke={PAL.okShade} strokeWidth="2" />
      <rect x="72" y="32" width="26" height="7" rx="1.4" fill={PAL.slate} />
      {/* The fist round the handle (5 December 2026, pose "grip"), the arm down from above */}
      <Hand pose="grip" x={88} y={26.5} rotate={180} scale={0.6} skin={SKIN.henk} sleeve={[PAL.green, PAL.greenShade]} arm={64} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
