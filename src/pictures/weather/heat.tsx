import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';
import { Bust } from '../bust';

/** A sun: a yellow disc with `n` short orange rays, the shade on its lower right. */
const sun = (cx: number, cy: number, r: number, ray = r * 0.42, width = r * 0.3, n = 8) => (
  <g>
    <g stroke={PAL.orange} strokeWidth={width} strokeLinecap="round">
      {Array.from({ length: n }, (_, i) => {
        const a = ((i * 360) / n) * (Math.PI / 180);
        const p = (d: number) => `${Math.round((cx + Math.cos(a) * d) * 10) / 10} ${Math.round((cy + Math.sin(a) * d) * 10) / 10}`;
        return <path key={i} d={`M${p(r + ray * 0.45)}L${p(r + ray * 0.45 + ray)}`} />;
      })}
    </g>
    <Shade color={PAL.orange} opacity={0.7} at={[cx + r * 0.9, cy + r * 0.6, r * 0.6, r * 1.2]}>
      <circle cx={cx} cy={cy} r={r} fill={PAL.yellow} />
    </Shade>
  </g>
);

/** A drop of water (sweat, or water), point up, its round bottom at (x, y + 0), r its radius. */
const drop = (x: number, y: number, r: number, fill: string = PAL.sky, rot = 0) => (
  <g transform={`rotate(${rot} ${x} ${y})`}>
    <path d={`M${x} ${y - r * 2.3}Q${x + r * 0.35} ${y - r * 1.3} ${x + r} ${y - r * 0.2}A${r} ${r} 0 1 1 ${x - r} ${y - r * 0.2}Q${x - r * 0.35} ${y - r * 1.3} ${x} ${y - r * 2.3}Z`} fill={fill} />
    <path d={`M${x - r * 0.45} ${y - r * 0.5}Q${x - r * 0.5} ${y + r * 0.15} ${x - r * 0.05} ${y + r * 0.45}`} fill="none" stroke={PAL.white} strokeWidth={Math.max(1.4, r * 0.32)} strokeLinecap="round" opacity=".8" />
  </g>
);

export default {
  // "de hittegolf": the heatwave (many very hot days) — a wall calendar whose days are all hot: in
  // each of its six day squares a yellow sun with orange rays.
  'w.hittegolf': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The sheet, its depth edge and the red header with the two rings */}
      <rect x="12" y="20" width="96" height="88" rx="2" fill={PAL.paperShade} />
      <rect x="12" y="16" width="96" height="88" rx="2" fill={PAL.white} />
      <path d="M12 18A2 2 0 0 1 14 16H106A2 2 0 0 1 108 18V34H12Z" fill={PAL.red} />
      <path d="M80 16H106A2 2 0 0 1 108 18V34H80Z" fill={PAL.redShade} opacity=".6" />
      <rect x="34" y="9" width="6" height="15" rx="1.5" fill={PAL.slate} />
      <rect x="80" y="9" width="6" height="15" rx="1.5" fill={PAL.slate} />
      {/* Six days, each a hot day */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const cx = 30 + (i % 3) * 30;
        const cy = 54 + Math.floor(i / 3) * 31;
        return (
          <g key={i}>
            <rect x={cx - 13} y={cy - 13} width="26" height="26" rx="2" fill="#fdf1d0" />
            {sun(cx, cy, 6.4, 3.6, 2.6)}
          </g>
        );
      })}
    </g>
  ),

  // "de dorst": the thirst ("ik heb dorst": I am thirsty) — Bram, hot and tired, his mouth a little
  // open, thinks of a cool glass of water (a thought cloud with the glass in it). A memory picture ('hook').
  'w.dorst': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="bram" x={42} y={128} scale={0.74} emotion="sick" talk bold />
      {/* The thought cloud: two rising circles, then the cloud */}
      <circle cx="70" cy="62" r="3.2" fill={PAL.ice} />
      <circle cx="77" cy="51" r="4.6" fill={PAL.ice} />
      <g fill="#e3f5ff">
        <circle cx="80" cy="30" r="17" />
        <circle cx="96" cy="22" r="14" />
        <circle cx="100" cy="40" r="11" />
        <rect x="66" y="22" width="44" height="26" rx="10" />
      </g>
      {/* The glass of water */}
      <path d="M78 14H100L97 46Q96.6 48 94.6 48H83.4Q81.4 48 81 46Z" fill={PAL.white} />
      <path d="M79.4 24H98.6L97 46Q96.6 48 94.6 48H83.4Q81.4 48 81 46Z" fill={PAL.sky} />
      <path d="M92 24H98.6L97 46Q96.6 48 94.6 48H92Z" fill={PAL.skyShade} />
      <path d="M78 14H100" stroke={PAL.mist} strokeWidth="2" />
      <Shine d="M83 29V43" width={2.6} opacity={0.8} />
    </g>
  ),

  // "zweten": to sweat — Jada, hot, with big drops of sweat on her forehead and running down by her
  // temples, two more flying off.
  'w.zweten': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="jada" x={60} y={132} scale={0.9} emotion="rest" bold />
      {/* The drops, placed in the bust's own box: by the temples, on a cheek, two flying off */}
      <g transform="translate(60 132) scale(0.9) translate(-60 -134)">
        {drop(38, 66, 5.4)}
        {drop(82, 66, 5.4)}
        {drop(75, 84, 4.6)}
        {drop(20, 44, 5.6, PAL.sky, -35)}
        {drop(100, 44, 5.6, PAL.sky, 35)}
      </g>
    </g>
  ),

  // "de waterfles": the water bottle — a tall reusable drinking bottle: a clear body with cool water
  // in it, a grey screw cap with a carry loop on top. Not the baby bottle of "de fles".
  'w.waterfles': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={26} ry={4} />
      {/* The carry loop and the cap */}
      <path d="M50 24V16Q50 9 57 9H63Q70 9 70 16V24" fill="none" stroke={PAL.slate} strokeWidth="5" />
      <rect x="44" y="20" width="32" height="16" rx="2" fill={PAL.slate} />
      <rect x="66" y="20" width="10" height="16" rx="2" fill={PAL.slateDark} />
      <path d="M50 24V32M56 24V32M62 24V32" stroke={PAL.slateDark} strokeWidth="1.6" />
      {/* The clear body and the water in it */}
      <path d="M42 36H78V98Q78 104 72 104H48Q42 104 42 98Z" fill="#d9f0fb" />
      <path d="M42 50H78V98Q78 104 72 104H48Q42 104 42 98Z" fill={PAL.ice} />
      <path d="M68 50H78V98Q78 104 72 104H68Z" fill={PAL.sky} opacity=".55" />
      <path d="M42 50H78" stroke={PAL.sky} strokeWidth="2" />
      {/* A grip band round the middle */}
      <rect x="42" y="70" width="36" height="10" fill={PAL.sky} />
      <rect x="68" y="70" width="10" height="10" fill={PAL.skyShade} />
      <Shine d="M47 40V64M47 86V96" width={3.4} opacity={0.9} />
    </g>
  ),

  // "de zonnebrand": the sunscreen (a cream against the sun) — an orange squeeze bottle standing on
  // its cap, a sun on its label, and a dab of white cream squeezed out beside it.
  'w.zonnebrand': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={56} cy={105} rx={40} ry={4} />
      {/* The bottle: body, flip cap at the bottom */}
      <Shade color={PAL.orangeShade} opacity={1} at={[76, 56, 12, 50]}>
        <path d="M30 20Q30 12 38 12H66Q74 12 74 20V84Q74 90 68 90H36Q30 90 30 84Z" fill={PAL.orange} />
      </Shade>
      <path d="M36 90H68V100Q68 104 64 104H40Q36 104 36 100Z" fill={PAL.paper} />
      <path d="M60 90H68V100Q68 104 64 104H60Z" fill={PAL.paperShade} />
      <path d="M36 92H68" stroke={PAL.mist} strokeWidth="2" />
      {/* The label with the sun */}
      <rect x="35" y="32" width="34" height="40" rx="2" fill={PAL.yellowShine} />
      {sun(52, 52, 7.6, 4.4, 3)}
      <Shine d="M35 22Q35 17 40 16" width={3} opacity={0.7} />
      {/* The dab of cream, squeezed out in a little swirl */}
      <path d="M80 104Q78 96 86 95Q86 88 93 88Q98 82 100 88Q102 94 100 95Q108 96 106 104Z" fill={PAL.paperShade} />
      <path d="M80 102Q78 94 86 93Q86 86 93 86Q98 80 100 86Q102 92 100 93Q106 94 104 102Z" fill={PAL.white} />
      <path d="M86 96Q93 99 100 95" fill="none" stroke={PAL.paperShade} strokeWidth="1.8" />
    </g>
  ),

  // "de zonnesteek": the sunstroke (ill from too much sun and heat) — Henk, bareheaded, ill and red in
  // the face, under a hard sun whose long rays hit his head. A memory picture ('hook').
  'w.zonnesteek': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="henk" x={70} y={128} scale={0.74} emotion="sick" tilt={-6} bold />
      {/* The flushed face: red cheeks and forehead, in the bust's own box */}
      <g transform="translate(70 128) scale(0.74) translate(-60 -134) rotate(-6 60 96)" fill={PAL.red} opacity=".45">
        <ellipse cx="69" cy="69.8" rx="6" ry="4.6" />
        <ellipse cx="46.6" cy="69" rx="3.2" ry="4.2" />
        <ellipse cx="57" cy="47" rx="9.5" ry="4.5" />
      </g>
      {/* The sun and its long rays on his head */}
      {sun(24, 24, 13, 6, 4)}
      <path d="M38 38L52 50M44 30L58 36M32 44L42 58" stroke={PAL.orange} strokeWidth="4.4" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
