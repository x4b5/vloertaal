import type { JSX } from 'react';
import { CastHead } from '../../components/Characters';
import { Bubble, Dots, Ground, Hand, Motion, PAL, SKIN, Shade, Shine, QuestionMark } from '../kit';

export default {
  // "aanspreekbaar": responsive (he reacts when you talk to him) — the scene of "bewusteloos"
  // (w.bewusteloos): Bram lies on the floor, a helper's hand on his shoulder asks "hello?" (the
  // bubble with the question mark). Only the meaning changes: his eyes are open and he answers
  // (his own bubble with talking dots). A memory picture ('hook'): the pair only reads side by side.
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
      <Shine d="M50 82H62" width={3} opacity={0.45} />
      <path d="M56 100L90 102" stroke={PAL.blue} strokeWidth="7" strokeLinecap="round" />
      <circle cx="94" cy="102" r="4.4" fill={SKIN.bram[0]} />
      {/* The head, eyes open, talking */}
      <g transform="translate(44 90) rotate(-90) scale(.56) translate(-60 -96)">
        <CastHead who="bram" expr="neutral" talk gaze={[0, 0]} />
      </g>
      {/* The helper's hand on his shoulder (a lighter navy sleeve than in "bewusteloos", so it reads on the dark card) */}
      <Hand pose="open" x={58} y={46} rotate={180} scale={0.66} skin={SKIN.amina} sleeve={[PAL.navyLight, PAL.navy]} />
      <Motion x={60} y={66} dir={0} spread={40} n={2} len={7} gap={14} color={PAL.line} width={3} />
      <Motion x={60} y={66} dir={180} spread={40} n={2} len={7} gap={14} color={PAL.line} width={3} />
      {/* "Hello? Can you hear me?" */}
      <Bubble x={76} y={14} w={34} h={30} tail="left">
        <QuestionMark x={93} y={29} size={24} color={PAL.sky} />
      </Bubble>
      {/* His answer: a bubble whose tail comes down to his face */}
      <g>
        <path d="M24 46L20 62L34 46Z" fill={PAL.yellowLight} transform="translate(0 3)" />
        <Bubble x={8} y={18} w={40} h={30} tail="none" fill="#fff3d6" depth={PAL.yellowLight}>
          <Dots cx={28} cy={33} gap={10} r={3.6} color={PAL.yellowShade} />
        </Bubble>
        <path d="M24 46L20 62L34 46Z" fill="#fff3d6" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
