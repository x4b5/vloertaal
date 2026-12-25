import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { PAL } from '../kit';
import { Coin } from './lening';

export default {
  // "de premie": the premium — the insurance card of "de zorgverzekering" (group34), smaller, and a coin
  // going into it from above along a short arrow: what you pay for the insurance. A memory picture
  // ('hook'); "per maand" is the month sheets, "de zorgverzekering" the card alone.
  'w.premie': () => (
    <g>
      <g transform="translate(0 20) rotate(-8 60 60) translate(60 60) scale(0.82) translate(-60 -60)">
        <rect x="14" y="34" width="92" height="58" rx="8" fill={PAL.paperShade} />
        <rect x="14" y="30" width="92" height="58" rx="8" fill={PAL.white} />
        <path d="M14 38A8 8 0 0 1 22 30H98A8 8 0 0 1 106 38V44H14Z" fill={PAL.sky} />
        <rect x="24" y="54" width="26" height="26" rx="5" fill={PAL.green} />
        <path d="M37 59V75M29 67H45" stroke={PAL.white} strokeWidth="6" strokeLinecap="round" />
        <path d="M60 60H94M60 72H84" stroke={PAL.mist} strokeWidth="5" strokeLinecap="round" />
      </g>
      <Arrow from={[80, 36]} to={[78, 58]} color={PAL.sky} width={6} head={10} />
      <Coin cx={82} cy={22} r={13} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
