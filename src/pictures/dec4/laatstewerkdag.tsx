import type { JSX } from 'react';
import { Arrow, PAL, Shine } from '../kit';

/** The calendar page: x, y the top-left corner, 4 x 3 days. */
const X = 10;
const Y = 22;
const W = 68;
const H = 78;
const CW = (W - 14) / 4;
const CH = (H - 30) / 3;

export default {
  // "de laatste werkdag": the last working day — a calendar page: every day crossed off, the last
  // one ringed in red; next to it an open door with the light outside and an arrow going out.
  'w.laatstewerkdag': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The calendar: depth edge, page, red header with its rings */}
      <rect x={X} y={Y + 4} width={W} height={H} rx="2" fill={PAL.paperShade} />
      <rect x={X} y={Y} width={W} height={H} rx="2" fill={PAL.white} />
      <path d={`M${X} ${Y + 2}A2 2 0 0 1 ${X + 2} ${Y}H${X + W - 2}A2 2 0 0 1 ${X + W} ${Y + 2}V${Y + 19}H${X}Z`} fill={PAL.red} />
      <path d={`M${X + W * 0.7} ${Y}H${X + W - 2}A2 2 0 0 1 ${X + W} ${Y + 2}V${Y + 19}H${X + W * 0.7}Z`} fill={PAL.redShade} opacity=".6" />
      <rect x={X + W * 0.26} y={Y - 6} width="5" height="13" rx="1.5" fill={PAL.slate} />
      <rect x={X + W * 0.74 - 5} y={Y - 6} width="5" height="13" rx="1.5" fill={PAL.slate} />
      {Array.from({ length: 12 }, (_, i) => {
        const cx = X + 7 + (i % 4) * CW + CW / 2;
        const cy = Y + 25 + Math.floor(i / 4) * CH + CH / 2;
        if (i === 11) {
          return (
            <g key={i}>
              <circle cx={cx} cy={cy} r={CH * 0.5} fill={PAL.red} />
              <circle cx={cx} cy={cy} r={CH * 0.24} fill={PAL.white} />
            </g>
          );
        }
        // A day that is done: its square, crossed off
        return (
          <g key={i}>
            <rect x={cx - CW * 0.3} y={cy - CH * 0.25} width={CW * 0.6} height={CH * 0.5} rx="1" fill={PAL.mist} />
            <path d={`M${cx - CW * 0.26} ${cy + CH * 0.2}L${cx + CW * 0.26} ${cy - CH * 0.2}`} stroke={PAL.steelDark} strokeWidth="1.8" />
          </g>
        );
      })}
      {/* The door: its frame, the light outside, the door leaf swung open */}
      <rect x="84" y="40" width="26" height="66" rx="1.2" fill={PAL.slate} />
      <rect x="88" y="44" width="18" height="62" fill={PAL.yellowShine} />
      <path d="M88 44L98 49V101L88 106Z" fill={PAL.wood} />
      <path d="M95.6 48V102" stroke={PAL.woodShade} strokeWidth="1.4" />
      <circle cx="96.4" cy="76" r="1.6" fill={PAL.slateDark} />
      <Arrow from={[72, 112]} to={[72, 112]} color="none" />
      <Arrow from={[80, 92]} to={[108, 92]} color={PAL.ok} width={5} head={8} />
      <Shine d={`M${X + 3} ${Y + 24}V${Y + 60}`} color={PAL.paperShade} width={2} opacity={0.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
