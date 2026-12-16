import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

/** The green call button with a white handset (as in "terugbellen" and "bereikbaar"), centred on (cx, cy). */
function CallButton({ cx, cy, r = 11 }: { cx: number; cy: number; r?: number }) {
  const s = r / 11;
  return (
    <g>
      <circle cx={cx} cy={cy + r * 0.12} r={r} fill={PAL.okShade} />
      <circle cx={cx} cy={cy} r={r} fill={PAL.ok} />
      <g transform={`translate(${cx} ${cy}) scale(${s}) rotate(-45)`}>
        <path d="M-6 -3Q0 3 6 -3" fill="none" stroke={PAL.white} strokeWidth="3" strokeLinecap="round" />
        <rect x="-9" y="-6" width="5.4" height="6" rx="2" fill={PAL.white} transform="rotate(30 -6 -3)" />
        <rect x="3.6" y="-6" width="5.4" height="6" rx="2" fill={PAL.white} transform="rotate(-30 6 -3)" />
      </g>
    </g>
  );
}

/** A round sky-blue badge with a white envelope (write a mail), centred on (cx, cy). */
function MailButton({ cx, cy, r = 11 }: { cx: number; cy: number; r?: number }) {
  const s = r / 11;
  return (
    <g>
      <circle cx={cx} cy={cy + r * 0.12} r={r} fill={PAL.skyShade} />
      <circle cx={cx} cy={cy} r={r} fill={PAL.sky} />
      <g transform={`translate(${cx} ${cy}) scale(${s})`}>
        <rect x="-6.6" y="-4.6" width="13.2" height="9.2" rx="1.2" fill={PAL.white} />
        <path d="M-5.6 -3.6L0 0.8L5.6 -3.6" fill="none" stroke={PAL.sky} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
}

export default {
  // "de contactpersoon": the contact person (the person you can call or write to) — Amina, and beside
  // her the green call button and the blue mail button: you can call her or write to her.
  'w.contactpersoon': () => (
    <g>
      <Bust who="amina" x={42} y={124} scale={0.74} expr="pleased" bold />
      <CallButton cx={93} cy={40} r={14} />
      <MailButton cx={93} cy={78} r={14} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
