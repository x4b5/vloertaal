import type { JSX } from 'react';
import { Ground, Move, PAL, Shade, Shine } from '../kit';

export default {
  // "de spoelkeuken": the dish room (where the washing-up is done) — the big hood dishwasher alone, its hood
  // raised; a blue rack of plates slides in along the steel counter from the left, half inside already, and
  // steam rises from the machine.
  // On the intro card the steam rises from the machine: it dissolves as it rises, then comes again (the owner, 30 November 2026).
  'w.spoelkeuken': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={54} ry={4} />
      {/* The steam */}
      <Move kind="rise" dy={14}>
        <path d="M68 16Q62 10 68 4M82 16Q76 10 82 4M96 16Q90 10 96 4" fill="none" stroke={PAL.mist} strokeWidth="3.6" strokeLinecap="round" />
      </Move>
      {/* The counter on the left */}
      <rect x="8" y="72" width="52" height="5" rx="1" fill={PAL.mist} />
      <rect x="12" y="77" width="44" height="27" fill={PAL.steel} />
      <Shine d="M16 82V98" width={2.4} opacity={0.6} />
      {/* The machine: the base, the dark inside, the raised hood */}
      <rect x="54" y="70" width="56" height="34" rx="2" fill={PAL.steel} />
      <rect x="60" y="78" width="44" height="6" rx="2" fill={PAL.slate} />
      <circle cx="98" cy="94" r="3" fill={PAL.green} />
      <rect x="56" y="42" width="52" height="30" fill={PAL.slateDark} />
      <Shade color={PAL.steel} opacity={0.8} at={[108, 40, 8, 26]}>
        <rect x="52" y="18" width="60" height="26" rx="4" fill={PAL.mist} />
      </Shade>
      <rect x="56" y="38" width="52" height="5" rx="2" fill={PAL.steel} />
      <Shine d="M57 23H80" width={2.4} opacity={0.9} />
      {/* The rack of plates, half in */}
      {[30, 46, 62, 78].map((x) => (
        <g key={x}>
          <ellipse cx={x + 2} cy={51} rx="8" ry="14" fill={PAL.paperShade} transform={`rotate(-14 ${x + 2} 51)`} />
          <ellipse cx={x} cy={50} rx="8" ry="14" fill={PAL.white} transform={`rotate(-14 ${x} 50)`} />
          <ellipse cx={x} cy={50} rx="4.4" ry="8.4" fill="none" stroke={PAL.ice} strokeWidth="2" transform={`rotate(-14 ${x} 50)`} />
        </g>
      ))}
      <rect x="18" y="58" width="70" height="14" rx="2" fill={PAL.blue} />
      {[23, 34, 45, 56, 67, 78].map((x) => <rect key={x} x={x} y="62" width="7" height="6" rx="1.5" fill={PAL.navy} />)}
    </g>
  ),
} as Record<string, () => JSX.Element>;
