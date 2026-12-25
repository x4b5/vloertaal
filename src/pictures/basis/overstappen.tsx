import type { JSX } from 'react';
import { Figure } from '../bust';
import { CurveArrow } from '../kitMeer';
import { Ground, Move, PAL, Shade, Shine } from '../kit';

export default {
  // "overstappen": to change (to another train or bus) — on the left a yellow train, on the right a red
  // bus, both seen from the front; a traveller with a bag walks from the train to the bus, a curved
  // sky-blue arrow over her goes from the one to the other. On the intro card she walks over from the
  // train to the bus (once: she changes).
  'w.overstappen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={52} ry={4} />
      {/* The train (left) */}
      <Shade color={PAL.yellowShade} opacity={1} at={[48, 66, 8, 40]}>
        <path d="M8 98V48Q8 34 22 34H32Q46 34 46 48V98Z" fill={PAL.yellow} />
      </Shade>
      <path d="M12 60V50Q12 40 22 40H32Q42 40 42 50V60Z" fill={PAL.slateDark} />
      <rect x="8" y="68" width="38" height="6" fill={PAL.blue} />
      <circle cx="15" cy="84" r="3.6" fill={PAL.white} />
      <circle cx="39" cy="84" r="3.6" fill={PAL.white} />
      <rect x="12" y="98" width="30" height="6" rx="2" fill={PAL.slate} />
      <Shine d="M13 46Q15 39 21 38" width={2.6} opacity={0.5} />
      {/* The bus (right) */}
      <Shade color={PAL.redShade} opacity={1} at={[114, 66, 8, 40]}>
        <rect x="74" y="30" width="38" height="68" rx="3" fill={PAL.red} />
      </Shade>
      <rect x="78" y="38" width="30" height="24" rx="3" fill={PAL.slateDark} />
      <rect x="80" y="32" width="26" height="4" rx="1" fill={PAL.yellowLight} />
      <circle cx="81" cy="84" r="3.6" fill={PAL.white} />
      <circle cx="105" cy="84" r="3.6" fill={PAL.white} />
      <rect x="86" y="80" width="14" height="6" rx="1" fill={PAL.redShade} />
      <rect x="76" y="96" width="9" height="8" rx="2" fill={PAL.slateDark} />
      <rect x="101" y="96" width="9" height="8" rx="2" fill={PAL.slateDark} />
      {/* The arrow from the train to the bus */}
      <CurveArrow from={[30, 26]} to={[92, 24]} bend={-14} color={PAL.sky} width={6} head={11} />
      {/* The traveller with her bag, walking to the right */}
      <Move kind="slow" dx={-24} once>
        <Figure who="jada" x={60} y={104} s={0.64} step={0.75} near={[[13.6, -59], [14.2, -46]]}>
          <path d="M15 -46Q17 -51 20 -46" fill="none" stroke={PAL.orangeShade} strokeWidth="1.6" />
          <path d="M11.4 -46H23.6Q25 -46 25 -44.6V-32.4Q25 -31 23.6 -31H11.4Q10 -31 10 -32.4V-44.6Q10 -46 11.4 -46Z" fill={PAL.orange} />
          <path d="M20 -46H23.6Q25 -46 25 -44.6V-32.4Q25 -31 23.6 -31H20Z" fill={PAL.orangeShade} />
        </Figure>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
