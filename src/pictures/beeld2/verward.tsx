import type { JSX } from 'react';
import { PAL, QuestionMark, Shade } from '../kit';
import { Bust } from '../bust';

/** A small house (home), its floor middle at (x, y), about 26 wide. */
function House({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <Shade color={PAL.cardShade} opacity={1} at={[x + 16, y - 9, 7, 14]}>
        <rect x={x - 11} y={y - 17} width="22" height="17" rx="1" fill={PAL.card} />
      </Shade>
      <path d={`M${x - 15} ${y - 15}L${x} ${y - 29}L${x + 15} ${y - 15}Z`} fill={PAL.clay} stroke={PAL.clay} strokeWidth="2" strokeLinejoin="round" />
      <path d={`M${x} ${y - 29}L${x + 15} ${y - 15}H${x + 6}Z`} fill={PAL.clayShade} />
      <rect x={x - 4} y={y - 11} width="8" height="11" rx="1" fill={PAL.woodShade} />
    </g>
  );
}

export default {
  // "verward": confused (the person does not know where they are) — Henk, the old client, looks
  // round with a puzzled face; in his thought bubble his home and a "?": where am I?
  'w.verward': () => (
    <g>
      <Bust who="henk" x={46} y={128} scale={0.8} emotion="confused" tilt={-6} bold />
      <circle cx="68" cy="60" r="3" fill={PAL.line} />
      <circle cx="74" cy="52" r="4.2" fill={PAL.line} />
      <circle cx="88" cy="32" r="21" fill={PAL.ice} transform="translate(0 3)" />
      <circle cx="88" cy="32" r="21" fill="#e3f5ff" />
      {/* The house and the "?" both inside the bubble (review, 16 December 2026) */}
      <g transform="translate(81 46) scale(0.75)"><House x={0} y={0} /></g>
      <QuestionMark x={99} y={33} size={18} color={PAL.sky} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
