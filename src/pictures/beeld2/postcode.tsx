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
  // "de postcode": the postcode (a short code for your street or town, part of your address) — the
  // form of "invullen": the name and the street are written in; the last field, picked out in yellow,
  // is short and holds the code itself: four blocks and two blocks (the shape of a Dutch postcode, no
  // digits or letters drawn). Beside it a house: it is part of your address.
  'w.postcode': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <FormSheet>
        <g>
          {field(34, 26)}
          <path d={script(22, 46, 40)} fill="none" stroke={PAL.blueShade} strokeWidth="2.6" />
          {field(58, 20)}
          <path d={script(22, 70, 48)} fill="none" stroke={PAL.blueShade} strokeWidth="2.6" />
          {/* The postcode: a short field with four blocks and two blocks */}
          <path d="M18 82H36" stroke={PAL.line} strokeWidth="2.6" />
          <rect x="18" y="87" width="46" height="14" rx="2" fill={TINT} />
          {[22, 28.5, 35, 41.5, 51, 57.5].map((x) => (
            <rect key={x} x={x} y="90" width="4.6" height="8" rx="1" fill={PAL.blueShade} />
          ))}
          <rect x="13.5" y="82.5" width="55" height="23" rx="5" fill="none" stroke={PAL.yellow} strokeWidth="4.4" />
        </g>
      </FormSheet>
      {/* The house: your address */}
      <g transform="translate(-3 0)">
        <path d="M78 104V84L94 71L110 84V104Z" fill={PAL.clayShade} transform="translate(2 2)" opacity=".5" />
        <path d="M78 104V84L94 71L110 84V104Z" fill={PAL.clay} />
        <path d="M96 76L110 87.4V104H96Z" fill={PAL.clayShade} opacity=".6" />
        <path d="M74 86L94 69.6L114 86" fill="none" stroke={PAL.slate} strokeWidth="4.4" />
        <rect x="89" y="90" width="10" height="14" rx="1" fill={PAL.navy} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
