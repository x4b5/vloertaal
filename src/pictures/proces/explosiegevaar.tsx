import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "het explosiegevaar": the danger of explosion — the yellow warning triangle with a black edge for
  // explosive atmospheres, with the black letters "EX" (drawn as strokes: part of the official sign, the one
  // place letters are allowed). Style B (2 December 2026): the sign alone, bigger, with the thin yellow rim of
  // the other warning signs; the round puffs of dust at its foot are gone (decoration, and toy-like).
  'w.explosiegevaar': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The sign: depth edge, yellow rim, black edge, yellow face */}
      <path d="M60 18L105 98H15Z" fill={PAL.yellowDark} stroke={PAL.yellowDark} strokeWidth="17" transform="translate(0 3.5)" />
      <path d="M60 18L105 98H15Z" fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="17" />
      <path d="M60 18L105 98H15Z" fill={PAL.ink} stroke={PAL.ink} strokeWidth="10" />
      <path d="M60 32L94 92H26Z" fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="4" />
      <path d="M77 62L94 92H60Z" fill={PAL.yellowShade} opacity=".55" />
      <Shine d="M46 44L36 62" color={PAL.yellowShine} width={4} opacity={0.9} />
      {/* The letters E and X, drawn as strokes */}
      <path d="M57 63H47V85H57M47 74H55" fill="none" stroke={PAL.ink} strokeWidth="5.5" strokeLinecap="butt" strokeLinejoin="miter" />
      <path d="M62 63L74 85M74 63L62 85" stroke={PAL.ink} strokeWidth="5.5" strokeLinecap="butt" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
