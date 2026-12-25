import type { JSX } from 'react';
import { Figure } from '../bust';
import { Capuchon } from '../leven/vreemde';
import { ExclaimMark } from '../kitMeer';
import { Ground, PAL } from '../kit';

export default {
  // "de winkeldiefstal": the shoplifting — a shop (red-and-white awning over a window with full shelves)
  // and a person in a grey hood hurrying out of it to the right with goods under the arm, without paying;
  // a red exclamation mark above.
  'w.winkeldiefstal': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={52} ry={4} />
      {/* The shop: wall, window with shelves, door */}
      <rect x="10" y="30" width="56" height="74" rx="3" fill={PAL.paper} />
      <rect x="54" y="30" width="12" height="74" fill={PAL.paperShade} />
      <rect x="15" y="42" width="34" height="34" rx="3" fill={PAL.ice} />
      <path d="M17 54H47M17 66H47" stroke={PAL.white} strokeWidth="2.4" />
      <rect x="18" y="46" width="6" height="8" rx="1.4" fill={PAL.red} />
      <rect x="26" y="47" width="6" height="7" rx="1.4" fill={PAL.yellow} />
      <rect x="34" y="46" width="6" height="8" rx="1.4" fill={PAL.green} />
      <rect x="20" y="58" width="6" height="8" rx="1.4" fill={PAL.blue} />
      <rect x="30" y="59" width="6" height="7" rx="1.4" fill={PAL.red} />
      <rect x="40" y="58" width="6" height="8" rx="1.4" fill={PAL.yellow} />
      <rect x="16" y="82" width="32" height="22" fill={PAL.slate} />
      <rect x="18" y="84" width="13" height="20" fill={PAL.ice} opacity=".75" />
      <rect x="33" y="84" width="13" height="20" fill={PAL.ice} opacity=".75" />
      {/* The striped awning */}
      <path d="M6 22H70L66 36H10Z" fill={PAL.red} />
      <path d="M14 22H22L21 36H13ZM30 22H38L37.5 36H30ZM46 22H54L54.5 36H47ZM62 22H70L67 36H63Z" fill={PAL.white} />
      <path d="M10 36H66" stroke={PAL.redShade} strokeWidth="3" strokeLinecap="round" />
      {/* The thief hurrying away in a hoodie, goods under his arm */}
      <Figure who="stranger" x={90} y={104} s={0.76} step={1} trui={[PAL.steel, PAL.steelDark]} headSize={0.35} near={[[12, -58], [10, -52]]}
        head={<Capuchon c={[PAL.steel, PAL.steelDark]} emotion="worried" />}>
        <rect x="2" y="-64" width="17" height="15" rx="2" fill={PAL.yellow} />
        <rect x="13" y="-64" width="6" height="15" rx="2" fill={PAL.yellowShade} />
      </Figure>
      <ExclaimMark x={109} y={20} size={22} color={PAL.red} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
