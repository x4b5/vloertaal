import type { JSX } from 'react';
import { CurveArrow, Hand, PAL, SKIN, Shine } from '../kit';

export default {
  // "afgeven": to hand in — at the reception desk (the counter with its desk bell): a hand from the
  // left holds a found brown wallet out over the counter to the receptionist's open hand on the right.
  // An arrow goes from one hand to the other.
  'w.afgeven': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The counter: a light ledge on a wooden front */}
      <rect x="4" y="84" width="112" height="24" rx="1" fill={PAL.wood} />
      <rect x="96" y="84" width="20" height="24" rx="1" fill={PAL.woodShade} />
      <path d="M30 90V104M60 90V104M90 90V104" stroke={PAL.woodShade} strokeWidth="2" />
      <rect x="2" y="76" width="116" height="9" rx="1.5" fill={PAL.paper} />
      <rect x="2" y="83" width="116" height="3" fill={PAL.paperShade} />
      {/* The desk bell on the ledge */}
      <ellipse cx="96" cy="76" rx="10" ry="2.8" fill={PAL.slate} />
      <path d="M87 75A9 9 0 0 1 105 75Z" fill={PAL.yellow} />
      <path d="M99 66.6A9 9 0 0 1 105 75H99Z" fill={PAL.yellowShade} />
      <rect x="94.4" y="62" width="3.2" height="4.6" rx="1" fill={PAL.slate} />
      {/* The receptionist's flat hand, from the right, palm up, ready to take it (the side pose of 5 December 2026) */}
      <Hand pose="side" x={119} y={58} rotate={-90} scale={0.72} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navyShade]} />
      {/* The wallet, held out */}
      <rect x="30" y="38" width="38" height="28" rx="2" fill={PAL.brown} transform="translate(0 2.6)" />
      <rect x="30" y="38" width="38" height="28" rx="2" fill={PAL.cardDark} />
      <path d="M53 38H68V56H58Q53 56 53 51Z" fill={PAL.brown} />
      <circle cx="60.6" cy="47" r="2.8" fill={PAL.brass} />
      <path d="M33 41.6H50" stroke={PAL.card} strokeWidth="1.6" />
      {/* The hand from the left, the wallet by its edge between thumb and fingers (the pinch pose) */}
      <Hand pose="pinch" x={7.4} y={45.5} rotate={90} scale={0.72} skin={SKIN.amina} sleeve={[PAL.purple, PAL.purpleShade]} />
      <CurveArrow from={[42, 28]} to={[80, 26]} bend={10} color={PAL.sky} width={5.4} head={11} />
      <Shine d="M8 79.6H40" width={1.6} opacity={1} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
