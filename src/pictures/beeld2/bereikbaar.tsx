import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

/** Four rising signal bars ("bereik"), the full ones in `on`; (x, y) = bottom left. */
function Signal({ x, y, s = 1, on = PAL.ok }: { x: number; y: number; s?: number; on?: string }) {
  return (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={x + i * 6 * s} y={y - (6 + i * 5) * s} width={4.2 * s} height={(6 + i * 5) * s} rx={0.8} fill={on} />
      ))}
    </g>
  );
}

/** The green call button with a white handset (as in "terugbellen", group11), centred on (cx, cy). */
function CallButton({ cx, cy, r = 11 }: { cx: number; cy: number; r?: number }) {
  const s = r / 11;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={PAL.ok} />
      <g transform={`translate(${cx} ${cy}) scale(${s}) rotate(-45)`}>
        <path d="M-6 -3Q0 3 6 -3" fill="none" stroke={PAL.white} strokeWidth="3" strokeLinecap="round" />
        <rect x="-9" y="-6" width="5.4" height="6" rx="2" fill={PAL.white} transform="rotate(30 -6 -3)" />
        <rect x="3.6" y="-6" width="5.4" height="6" rx="2" fill={PAL.white} transform="rotate(-30 6 -3)" />
      </g>
    </g>
  );
}

export default {
  // "bereikbaar": can be reached (by phone) — Amina holds up her phone; its screen shows full signal
  // bars ("bereik") and the green call button: you can call her now.
  'w.bereikbaar': () => (
    <g>
      <Bust who="amina" x={36} y={126} scale={0.7} expr="pleased" bold reach={[{ side: 'r', pose: 'hold', x: 76, y: 97, rotate: 6, scale: 0.62, elbow: [84, 123], hold: (
        <g transform="translate(-6 7) rotate(6 86 48) translate(87 82) scale(.68) translate(-87 -82)">
          <rect x={66} y={8} width={42} height={76} rx="5" fill={PAL.slateDark} transform="translate(2 3)" />
          <rect x={66} y={8} width={42} height={76} rx="5" fill={PAL.slate} />
          <rect x={69.5} y={14} width={35} height={64} rx="3" fill="#e3f5ff" />
          <Signal x={74} y={42} s={1.3} />
          <CallButton cx={87} cy={56} r={9} />
        </g>
      ) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
