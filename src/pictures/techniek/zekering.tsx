import type { JSX } from 'react';
import { Ground, Move, PAL, Shine } from '../kit';

export default {
  // "de zekering": the circuit breaker — an open fuse box with a row of five white breakers: four levers
  // up, one lever down (it tripped), a red flag in its little window and a yellow flash over it.
  // On the intro card: the lever drops down (it trips), then the flag and the flash, once (it trips: it happens once).
  'w.zekering': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={50} ry={3.5} />
      {/* The box: its frame, the panel inside, the rail */}
      <rect x="10" y="24" width="100" height="78" rx="4" fill={PAL.steel} />
      <rect x="15" y="29" width="90" height="68" rx="2" fill={PAL.mist} />
      <rect x="15" y="60" width="90" height="6" fill={PAL.steel} />
      {/* The five breakers */}
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 19 + i * 17;
        return (
          <g key={i}>
            <rect x={x} y="40" width="15" height="46" rx="1.6" fill={PAL.paper} />
            <rect x={x + 11} y="40" width="4" height="46" rx="1.4" fill={PAL.paperShade} />
            <rect x={x + 3} y="54" width="9" height="20" rx="2" fill={PAL.slateDark} />
            <rect x={x + 4} y="44" width="7" height="5" rx="1" fill={PAL.slateDark} />
            {i !== 3 && <rect x={x + 4} y="55" width="7" height="10" rx="2" fill={PAL.slate} />}
          </g>
        );
      })}
      {/* The tripped one: its lever down, the flag, the flash */}
      <Move kind="drop" dy={-9}>
        <rect x="74" y="64" width="7" height="10" rx="2" fill={PAL.slate} />
      </Move>
      <Move kind="show" once>
        <rect x="74.6" y="44.6" width="5.8" height="3.8" rx="1" fill={PAL.red} />
      </Move>
      <Move kind="show">
        <path d="M80 4L68 22H77L71 38L88 16H78L84 4Z" fill={PAL.yellowShade} transform="translate(1 1.4)" />
        <path d="M80 4L68 22H77L71 38L88 16H78L84 4Z" fill={PAL.yellow} />
      </Move>
      <Shine d="M13 28H40" width={2} opacity={0.7} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
