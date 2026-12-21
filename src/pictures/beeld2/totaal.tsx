import type { JSX, ReactNode } from 'react';
import { PAL, Shade } from '../kit';

/** A sheet of paper (as the payslip of "de loonstrook", ../group10.tsx). */
function Paper({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y + 4} width={w} height={h} rx="5" fill={PAL.mist} />
      <Shade color={PAL.paperShade} opacity={1} at={[x + w + 4, y + h / 2, 12, h]}>
        <rect x={x} y={y} width={w} height={h} rx="5" fill={PAL.paper} />
      </Shade>
      {children}
    </g>
  );
}

export default {
  // "het totaal": the total — the payslip of "de loonstrook", now with only the amounts: short
  // bars in a column, a rule under them, and under the rule one long bar in the yellow glow of
  // "what is meant": all of them added up. No digits. A memory picture ('hook').
  'w.totaal': () => (
    <g strokeLinecap="round">
      <Paper x={26} y={8} w={68} h={98}>
        {[[64, 22], [70, 33], [58, 44], [68, 55]].map(([x0, y]) => (
          <path key={y} d={`M${x0} ${y}H84`} stroke={PAL.steel} strokeWidth="4" />
        ))}
        <path d="M34 67H86" stroke={PAL.slate} strokeWidth="3" />
        <ellipse cx={60} cy={84} rx={29} ry={12} fill={PAL.yellowLight} opacity=".9" />
        <path d="M40 84H84" stroke={PAL.slate} strokeWidth="6" />
      </Paper>
    </g>
  ),
} as Record<string, () => JSX.Element>;
