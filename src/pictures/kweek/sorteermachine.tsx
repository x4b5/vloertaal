import type { JSX } from 'react';
import { Arrow, Ground, Move, PAL, Shade } from '../kit';

/** A tomato centred on (x, y): red or still green, a calyx and a highlight. */
function Tomato({ x, y, r, ripe = true }: { x: number; y: number; r: number; ripe?: boolean }) {
  const [c, sh] = ripe ? [PAL.red, PAL.redShade] : [PAL.leaf, PAL.leafShade];
  return (
    <g>
      <Shade color={sh} opacity={1} at={[x + r * 0.9, y + r * 0.4, r * 0.6, r * 1.2]}>
        <circle cx={x} cy={y} r={r} fill={c} />
      </Shade>
      <path d={`M${x - r * 0.45} ${y - r * 0.8}L${x} ${y - r * 0.55}L${x + r * 0.45} ${y - r * 0.8}`} fill="none" stroke={PAL.greenShade} strokeWidth={Math.max(1.6, r * 0.24)} strokeLinecap="round" />
      <circle cx={x - r * 0.4} cy={y - r * 0.2} r={r * 0.2} fill={PAL.white} opacity=".55" />
    </g>
  );
}

/** A plastic crate, front face (x, y) w x h, with its top edge seen a little from above. */
const crate = (x: number, y: number, w: number, h: number, c: string, sh: string) => (
  <g>
    <path d={`M${x} ${y}H${x + w}V${y + h - 2}Q${x + w} ${y + h} ${x + w - 2} ${y + h}H${x + 2}Q${x} ${y + h} ${x} ${y + h - 2}Z`} fill={c} />
    <rect x={x + w - 7} y={y} width={7} height={h} rx={2} fill={sh} />
    <rect x={x + 5} y={y + 5} width={w - 16} height={4} rx={2} fill={sh} />
  </g>
);

export default {
  // "de sorteermachine": the sorting machine (round 8, 5 December 2026) — one belt brings red and
  // green tomatoes mixed; at its end a steel splitter sends them two ways: a big red arrow down to the
  // left into a crate of red tomatoes, a big green arrow down to the right into a crate of green ones.
  // Before, a camera, a belt, chutes and two crates: too many small parts.
  // On the intro card a red tomato drops into the left crate.
  'w.sorteermachine': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={54} ry={4} />
      {/* The belt with the mixed tomatoes */}
      <rect x="22" y="30" width="76" height="9" rx="2" fill={PAL.slateDark} />
      <rect x="22" y="30" width="76" height="3" rx="1.4" fill={PAL.steel} />
      <Tomato x={34} y={22} r={7} />
      <Tomato x={52} y={22} r={7} ripe={false} />
      <Tomato x={70} y={22} r={7} />
      <Tomato x={88} y={22} r={7} ripe={false} />
      {/* The splitter under the belt's end */}
      <path d="M52 40H68L60 54Z" fill={PAL.steel} stroke={PAL.slate} strokeWidth="1.6" paintOrder="stroke" />
      {/* The two ways */}
      <Arrow from={[52, 50]} to={[28, 72]} color={PAL.red} width={8} head={14} />
      <Arrow from={[68, 50]} to={[92, 72]} color={PAL.leaf} width={8} head={14} />
      {/* The crates and the tomatoes in them */}
      <Tomato x={16} y={82} r={7} />
      <Tomato x={30} y={81} r={7} />
      <Move kind="drop" dy={-22}>
        <Tomato x={42} y={82} r={7} />
      </Move>
      <Tomato x={78} y={82} r={7} ripe={false} />
      <Tomato x={92} y={81} r={7} ripe={false} />
      <Tomato x={104} y={82} r={7} ripe={false} />
      {crate(6, 84, 46, 20, PAL.blue, PAL.blueShade)}
      {crate(68, 84, 46, 20, PAL.blue, PAL.blueShade)}
    </g>
  ),
} as Record<string, () => JSX.Element>;
