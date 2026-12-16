import type { JSX } from 'react';
import { PAL } from '../kit';

const TINT = '#e3f5ff';

/** "Writing" in a rounded, joined script: a wavy line from (x, y), `w` long (no letters). */
const script = (x: number, y: number, w: number) => {
  const n = Math.max(2, Math.round(w / 7));
  const step = w / n;
  let d = `M${x} ${y}`;
  for (let i = 0; i < n; i++) d += `q${(step / 2).toFixed(1)} ${i % 2 ? 4.5 : -4.5} ${step.toFixed(1)} 0`;
  return d;
};

/**
 * The form of l.forms (the sheet of "invullen": a depth edge, a navy title bar, label lines over
 * tinted fields). The same sheet in "het verplichte veld", "de postcode" and "de hoofdletters": only
 * the one field that is the word changes.
 */
function FormSheet({ children }: { children?: JSX.Element }) {
  return (
    <g>
      <rect x="10" y="16" width="76" height="92" rx="4" fill={PAL.paperShade} />
      <rect x="10" y="12" width="76" height="92" rx="4" fill={PAL.white} />
      <rect x="18" y="20" width="32" height="7" rx="2" fill={PAL.navy} />
      {children}
    </g>
  );
}

/** A field on the form: its label line at y, the tinted field under it (y + 5 to y + 19). */
const field = (y: number, label: number, w = 60) => (
  <g>
    <path d={`M18 ${y}H${18 + label}`} stroke={PAL.line} strokeWidth="2.6" />
    <rect x="18" y={y + 5} width={w} height="14" rx="2" fill={TINT} />
    <rect x="18" y={y + 17} width={w} height="2" rx="1" fill={PAL.ice} />
  </g>
);

/** The asterisk of a required field, drawn as three crossing strokes (a shape, not a letter). */
function Asterisk({ x, y, r }: { x: number; y: number; r: number }) {
  const d = [90, 30, -30]
    .map((a) => {
      const c = Math.cos((a * Math.PI) / 180) * r;
      const s = Math.sin((a * Math.PI) / 180) * r;
      return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}L${(x + c).toFixed(1)} ${(y + s).toFixed(1)}`;
    })
    .join('');
  return (
    <g>
      <path d={d} transform="translate(0 1.8)" stroke={PAL.redShade} strokeWidth={r * 0.5} />
      <path d={d} stroke={PAL.red} strokeWidth={r * 0.5} />
    </g>
  );
}

export default {
  // "het verplichte veld": the required field (you must fill it in; often marked with a *) — the form of
  // "invullen" with three fields: the top and bottom ones are written in, the middle one is still empty,
  // with a red frame and a big red asterisk at its label: this one you must fill in.
  'w.verplichtveld': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <FormSheet>
        <g>
          {field(34, 26)}
          <path d={script(22, 46, 44)} fill="none" stroke={PAL.blueShade} strokeWidth="2.6" />
          {field(82, 22)}
          <path d={script(22, 94, 36)} fill="none" stroke={PAL.blueShade} strokeWidth="2.6" />
          {/* The required field: empty, a red frame */}
          <path d="M18 58H38" stroke={PAL.line} strokeWidth="2.6" />
          <rect x="18" y="63" width="60" height="14" rx="2" fill={PAL.white} stroke={PAL.red} strokeWidth="3.2" />
        </g>
      </FormSheet>
      <Asterisk x={96} y={58} r={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
