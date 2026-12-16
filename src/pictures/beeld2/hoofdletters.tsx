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

export default {
  // "de hoofdletters": the capital letters (A, B, C) — the form of "invullen": the top field is written
  // in small joined writing; the name field under it, picked out in yellow, is a row of separate boxes,
  // and in every box one big, tall block that fills it from top to bottom: one capital per box ("Schrijf
  // je naam in hoofdletters"). Beside it the keyboard's capital key (the shift key, its hollow up arrow):
  // big letters. No real letters drawn.
  'w.hoofdletters': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <FormSheet>
        <g>
          {field(34, 26)}
          <path d={script(22, 46, 40)} fill="none" stroke={PAL.blueShade} strokeWidth="2" />
          {/* The name field: one box per capital, each filled by a tall block */}
          <path d="M18 62H40" stroke={PAL.line} strokeWidth="2.6" />
          {[18, 30, 42, 54].map((x) => (
            <g key={x}>
              <rect x={x} y="68" width="12" height="26" rx="1" fill={PAL.white} stroke={PAL.steel} strokeWidth="1.6" />
              <rect x={x + 3} y="71.5" width="6" height="19" rx="1" fill={PAL.blueShade} />
            </g>
          ))}
          <rect x="13" y="63" width="58" height="36" rx="6" fill="none" stroke={PAL.yellow} strokeWidth="4.4" />
        </g>
      </FormSheet>
      {/* The capital key (the shift key) of a keyboard: a key with a broad, hollow up arrow */}
      <g transform="translate(-2 0)">
        <rect x="78" y="66" width="33" height="33" rx="4" fill={PAL.steel} transform="translate(0 4)" />
        <rect x="78" y="66" width="33" height="33" rx="4" fill={PAL.paper} />
        <path d="M94.5 71.4L106.6 84.6H100.4V93.4H88.6V84.6H82.4Z" fill={PAL.sky} stroke={PAL.sky} strokeWidth="1.8" />
        <path d="M94.5 77.6L101 83.4H97.2V90.6H91.8V83.4H88Z" fill={PAL.paper} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
