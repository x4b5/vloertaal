import type { JSX } from 'react';
import { PAL, Shade, Shine, Tick } from '../kit';
import { Bust } from '../bust';

export default {
  // "de beugel": the safety bar of a ride — Jada sits in the red seat of the ride car (the car of
  // "de attractie"), seen from the front, and the padded over-the-shoulder bar is down: it comes
  // over her head and both shoulders to the lock in front of her chest. A small tick: it is shut.
  'w.beugel': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The seat: a red shell with a high back and side bolsters */}
      <Shade color={PAL.redShade} opacity={1} at={[106, 80, 14, 50]}>
        <path d="M14 120V70Q14 62 22 60H30V36Q30 24 42 24H78Q90 24 90 36V60H98Q106 62 106 70V120Z" fill={PAL.red} />
      </Shade>
      <path d="M36 120V40Q36 32 44 32H76Q84 32 84 40V120Z" fill={PAL.redShade} />
      <Bust who="jada" x={60} y={122} scale={0.62} expr="pleased" />
      {/* The over-the-shoulder bar: over the head, down both shoulders, to the lock at the chest */}
      <path d="M49 112L46 98Q41 90 41 78V46Q41 36 51 36H69Q79 36 79 46V78Q79 90 74 98L71 112" fill="none" stroke={PAL.steelDark} strokeWidth="13" />
      <path d="M49 112L46 98Q41 90 41 78V46Q41 36 51 36H69Q79 36 79 46V78Q79 90 74 98L71 112" fill="none" stroke={PAL.slate} strokeWidth="10" />
      <path d="M38 50V80Q38 88 42 94M82 50V80Q82 88 78 94" fill="none" stroke={PAL.coat} strokeWidth="1.6" />
      <rect x="40" y="104" width="40" height="16" rx="2" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2" paintOrder="stroke" />
      <rect x="47" y="108" width="26" height="5" rx="1.2" fill={PAL.yellow} />
      <Shine d="M20 70Q20 64 26 63" color={PAL.redLight} width={2.4} opacity={0.8} />
      <Tick x={101} y={22} r={11} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
