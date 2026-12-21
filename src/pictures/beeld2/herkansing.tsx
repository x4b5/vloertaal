import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

/** The test paper of "het examen" (group11), upright: three questions, each with an empty box. */
function ExamSheet() {
  return (
    <g transform="rotate(-6 44 62)">
      <rect x="16" y="24" width="52" height="72" rx="3" fill={PAL.paperShade} transform="translate(2 4)" />
      <rect x="16" y="24" width="52" height="72" rx="3" fill={PAL.white} />
      {[40, 58, 76].map((y) => (
        <g key={y}>
          <rect x="23" y={y - 5} width="10" height="10" rx="2" fill="none" stroke={PAL.line} strokeWidth="2.2" />
          <path d={`M39 ${y}H61`} stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}

/** A round "again" arrow: nearly a full circle round (cx, cy), the head at the top. */
function AgainArrow({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const at = (deg: number) => {
    const t = (deg * Math.PI) / 180;
    return `${(cx + Math.cos(t) * r).toFixed(1)} ${(cy + Math.sin(t) * r).toFixed(1)}`;
  };
  // From the top left (−120°) clockwise round to just short of the top (−70°).
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${at(-62)}A${r} ${r} 0 1 1 ${at(-118)}`} fill="none" stroke={PAL.sky} strokeWidth="7.5" />
      <path d={`M${cx - r * 0.5 - 9} ${cy - r * 0.87 - 2}L${cx - r * 0.5 + 6} ${cy - r * 0.87 - 9}L${cx - r * 0.5 + 3} ${cy - r * 0.87 + 8}Z`} fill={PAL.sky} stroke={PAL.sky} strokeWidth="3" />
    </g>
  );
}

export default {
  // "de herkansing": the resit (a new chance) — the test paper of "het examen" again, its boxes
  // empty, a pencil ready beside it, and a big round "again" arrow: you do the exam once more. No
  // red cross (that is "gezakt"). A memory picture ('hook').
  'w.herkansing': () => (
    <g>
      <ExamSheet />
      {/* The pencil of "het examen", ready */}
      <g transform="translate(4 10) rotate(28 70 82)">
        <rect x="66" y="60" width="7" height="28" rx="1.5" fill={PAL.yellow} />
        <rect x="70" y="60" width="3" height="28" fill={PAL.yellowShade} />
        <rect x="66" y="56" width="7" height="6" rx="2" fill={PAL.redLight} />
        <path d="M66 88L69.5 96L73 88Z" fill={PAL.card} />
        <path d="M68.6 94L69.5 96L70.4 94Z" fill={PAL.ink} />
      </g>
      <AgainArrow cx={88} cy={38} r={18} />
      <Shine d="M22 30H34" width={2.6} opacity={0.4} color={PAL.paperShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
