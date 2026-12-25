import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { PAL } from '../kit';
import { LoginWindow } from './account';

/** The phone that gets the code: a text message with the six dots of the code on its screen. */
function CodePhone({ x, y }: { x: number; y: number }) {
  const w = 28;
  const h = 48;
  return (
    <g>
      <rect x={x + 2.5} y={y + 3} width={w} height={h} rx="6" fill={PAL.slateDark} />
      <rect x={x} y={y} width={w} height={h} rx="6" fill={PAL.slate} />
      <rect x={x + 3.5} y={y + 6} width={w - 7} height={h - 12} rx="3" fill="#e3f5ff" />
      {/* The text message: a green bubble with the code */}
      <path d={`M${x + 6} ${y + 13}H${x + w - 6}V${y + 29}H${x + 11}L${x + 7} ${y + 33}V${y + 13}Z`} fill={PAL.ok} />
      {Array.from({ length: 3 }, (_, i) => <circle key={i} cx={x + 10.5 + i * 5.5} cy={y + 18.4} r="1.7" fill={PAL.white} />)}
      {Array.from({ length: 3 }, (_, i) => <circle key={i} cx={x + 10.5 + i * 5.5} cy={y + 24} r="1.7" fill={PAL.white} />)}
    </g>
  );
}

export default {
  // "de inlogcode": the login code (a code you get by text or in an app) — the log-in window of "het
  // account" (l.login); the secret field is six boxes for a code, in the yellow glow of "what is
  // meant", and the phone beside the window got the code in a text message.
  'w.inlogcode': () => (
    <g>
      <LoginWindow focus="code" />
      <CodePhone x={80} y={10} />
      <Arrow from={[94, 60]} to={[94, 78]} color={PAL.ok} width={4.4} head={9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
