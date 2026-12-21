import type { JSX } from 'react';
import { Ground, PAL, Shade } from '../kit';
import { Bust } from '../bust';

/** A clipboard with a checklist, upright, its top-left corner at (x, y), `w` wide (h = 1.3 w). */
function Clipboard({ x, y, w }: { x: number; y: number; w: number }) {
  const h = w * 1.3;
  const k = w / 24;
  return (
    <g>
      <rect x={x + 1.6} y={y + 2} width={w} height={h} rx={2} fill={PAL.navyShade} />
      <rect x={x} y={y} width={w} height={h} rx={2} fill={PAL.navy} stroke={PAL.navyRim} strokeWidth="1.2" />
      <rect x={x + 3 * k} y={y + 4 * k} width={w - 6 * k} height={h - 7 * k} rx={1} fill={PAL.paper} />
      <rect x={x + w / 2 - 5 * k} y={y - 2 * k} width={10 * k} height={5 * k} rx={1.2} fill={PAL.steel} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <path d={`M${x + 5.4 * k} ${y + (11 + i * 7) * k}l${1.6 * k} ${1.6 * k}l${3 * k} ${-3.2 * k}`} fill="none" stroke={PAL.blue} strokeWidth={1.6 * k} strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M${x + 12 * k} ${y + (11 + i * 7) * k}H${x + 18.6 * k}`} stroke={PAL.line} strokeWidth={1.6 * k} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}

export default {
  // "de controle": the check (an inspection at work) — Henk as the inspector at the open door of the
  // company hall (the blue cladding and sawtooth roof of "het leerbedrijf"): a clipboard in his hand
  // and an ID card on a lanyard, a calm face. No uniform, no cap: a visitor who checks, not the
  // police. "de inspectie" of the same lesson is the clipboard with the magnifying glass alone.
  // A memory picture ('hook').
  'w.controle': () => (
    <g strokeLinejoin="round">
      <Ground cx={64} cy={106} rx={54} ry={4} />
      {/* The hall: a sawtooth roof over blue cladding */}
      {[52, 80].map((x) => (
        <g key={x}>
          <path d={`M${x} 30L${x + 22} 14V30Z`} fill={PAL.steel} stroke={PAL.steel} strokeWidth="2" />
          <path d={`M${x + 22} 14L${x + 27} 16V30H${x + 22}Z`} fill={PAL.ice} stroke={PAL.ice} strokeWidth="1.4" />
        </g>
      ))}
      <Shade color={PAL.blueShade} opacity={1} at={[118, 70, 10, 44]}>
        <rect x="50" y="28" width="62" height="78" rx="1.5" fill={PAL.blue} />
      </Shade>
      <rect x="50" y="28" width="62" height="4" fill={PAL.navy} />
      <path d="M58 34V104M104 34V104" stroke={PAL.blueShade} strokeWidth="1.3" className="pic-fine" />
      {/* The doorway, open: the dark hall inside, the door swung out on its hinge */}
      <rect x="64" y="42" width="30" height="64" fill={PAL.slateDark} />
      <path d="M94 42L106 37V110L94 106Z" fill={PAL.paper} />
      <path d="M97 47L103 45V60L97 62Z" fill={PAL.ice} />
      <path d="M96.6 76V84" stroke={PAL.steelDark} strokeWidth="2.4" strokeLinecap="round" />
      {/* Henk the inspector, his ID card on a lanyard, the clipboard in his hand */}
      <Bust
        who="henk"
        x={38}
        y={124}
        scale={0.66}
        expr="neutral"
        bold
        wear={(
          <g>
            <path d="M50 94L44 113M68 94L48 113" fill="none" stroke={PAL.sky} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="37" y="111" width="18" height="15" rx="1.6" fill={PAL.white} />
            <rect x="37" y="111" width="18" height="4.4" rx="1.6" fill={PAL.sky} />
            <rect x="40" y="117.6" width="5.6" height="6" rx="1" fill={PAL.mist} />
            <path d="M48 119H52.4M48 122.6H51" stroke={PAL.line} strokeWidth="1.4" strokeLinecap="round" />
          </g>
        )}
        reach={[{ side: 'r', pose: 'hold', x: 64, y: 110, scale: 0.47, elbow: [76, 126], keep: true, hold: <Clipboard x={50} y={76} w={24} /> }]}
      />
    </g>
  ),
} as Record<string, () => JSX.Element>;
