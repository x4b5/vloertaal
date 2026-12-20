import type { JSX } from 'react';
import { CastHead } from '../../components/Characters';
import { Bubble, Dots, Ground, Motion, PAL, SKIN, Shade, Shine, QuestionMark } from '../kit';
import { Bust } from '../bust';

export default {
  // "aanspreekbaar": responsive (he reacts when you talk to him) — drawing review 20 December 2026: before,
  // a hand from above pressed on his chest with shake lines, the picture of CPR (chest compressions), a
  // wrong act for this word in the lesson about calling 112. Now Amina kneels behind Bram, who lies on the
  // floor; she taps his SHOULDER (two small tap lines) and asks "hello?" (her bubble with the question
  // mark). His eyes are open and he answers (his own bubble with talking dots). No hand on the chest.
  // A memory picture ('hook'): it is shown with the meaning.
  'w.aanspreekbaar': () => (
    <g strokeLinejoin="round">
      <Ground cx={62} cy={104} rx={52} ry={4} />
      {/* The legs, lying flat */}
      <rect x="82" y="88" width="26" height="13" rx="6" fill={PAL.slate} />
      <rect x="82" y="96" width="26" height="5" rx="2.5" fill={PAL.slateDark} />
      <rect x="104" y="86" width="10" height="16" rx="5" fill={PAL.slateDark} transform="rotate(35 109 94)" />
      {/* The body in its orange vest */}
      <Shade color={PAL.orangeShade} opacity={1} at={[62, 108, 50, 10]}>
        <rect x="38" y="78" width="52" height="24" rx="11" fill={PAL.orange} />
      </Shade>
      <Shine d="M64 84H74" width={3} opacity={0.45} />
      <path d="M56 100L90 102" stroke={PAL.blue} strokeWidth="7" strokeLinecap="round" />
      <circle cx="94" cy="102" r="4.4" fill={SKIN.bram[0]} />
      {/* The head, eyes open, talking */}
      <g transform="translate(44 90) rotate(-90) scale(.56) translate(-60 -96)">
        <CastHead who="bram" expr="neutral" talk gaze={[0, 0]} />
      </g>
      {/* Amina kneels behind him and taps his shoulder with a flat hand, asking */}
      <Bust who="amina" x={90} y={81} scale={0.5} expr="neutral" talk tilt={-8} flip reach={[
        { side: 'l', pose: 'side', x: 58, y: 84, rotate: -150, scale: 0.42, mirror: true, elbow: [70, 70] },
      ]} />
      <Motion x={54} y={74} dir={-110} spread={50} n={2} len={5} gap={4} color={PAL.line} width={2.6} />
      {/* "Hello? Can you hear me?" */}
      <Bubble x={74} y={4} w={34} h={26} tail="left">
        <QuestionMark x={91} y={17} size={20} color={PAL.sky} />
      </Bubble>
      {/* His answer: a bubble whose tail comes down to his face */}
      <g>
        <path d="M24 46L22 64L34 46Z" fill={PAL.yellowLight} transform="translate(0 3)" />
        <Bubble x={6} y={20} w={40} h={28} tail="none" fill="#fff3d6" depth={PAL.yellowLight}>
          <Dots cx={26} cy={34} gap={10} r={3.6} color={PAL.yellowShade} />
        </Bubble>
        <path d="M24 46L22 64L34 46Z" fill="#fff3d6" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
