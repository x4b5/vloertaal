import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "het stof": the dust — a wooden shelf seen from a little above, its top grey with a layer of
  // dust; a fingertip has drawn a clean line through it, and a little dust cloud rises at the side.
  // (Not "stoffen", the duster at work.)
  'w.stof': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The shelf's brackets */}
      <path d="M26 80V92H34M86 80V92H78" fill="none" stroke={PAL.steel} strokeWidth="3.6" />
      {/* The shelf: top, front edge, end */}
      <path d="M8 72L24 54H112L96 72Z" fill={PAL.wood} />
      <rect x="8" y="72" width="88" height="8" fill={PAL.woodShade} />
      <path d="M96 72L112 54V62L96 80Z" fill={PAL.cardDark} />
      {/* The dust layer on the top, and specks in it */}
      <path d="M13 70L26.6 56H108L94.4 70Z" fill={PAL.mist} />
      <g fill={PAL.line}>
        <circle cx="30" cy="66" r="1.2" />
        <circle cx="44" cy="60" r="1.2" />
        <circle cx="60" cy="66" r="1.2" />
        <circle cx="90" cy="60" r="1.2" />
        <circle cx="100" cy="58" r="1.2" />
        <circle cx="24" cy="62" r="1.2" />
      </g>
      {/* The clean line the finger drew */}
      <path d="M36 67L76 59" stroke={PAL.wood} strokeWidth="4.4" />
      {/* The little dust cloud */}
      <g fill={PAL.mist}>
        <circle cx="24" cy="44" r="6" />
        <circle cx="33" cy="40" r="7.4" />
        <circle cx="42" cy="45" r="5" />
        <circle cx="29" cy="48" r="4.6" />
      </g>
      <g fill={PAL.line}>
        <circle cx="16" cy="34" r="1.6" />
        <circle cx="44" cy="32" r="1.4" />
        <circle cx="50" cy="40" r="1.2" />
      </g>
      {/* The hand whose fingertip drew it */}
      {/* (5 December 2026: the kit's hand from the side, pose "press": the fingertip in the dust at the
          end of the line) */}
      <Hand pose="press" x={96.5} y={31.4} rotate={-150} scale={0.72} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navyShade]} arm={50} mirror />
    </g>
  ),
} as Record<string, () => JSX.Element>;
