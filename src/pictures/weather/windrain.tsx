import type { JSX } from 'react';
import { Ground, Move, PAL, Shade, Shine, twinkle } from '../kit';
import { Bust } from '../bust';

/**
 * "Wind, regen en onweer" (l.windrain, u.weather, 19 December 2026). Six pictures that must not look
 * alike in a choice, nor like "de wind" (flag and small tree), "de regen" (light cloud, drops) or
 * "het onweer" (dark cloud, cartoon bolt):
 *  - waaien: a windsock on its pole, blown out straight (it flutters on the intro card);
 *  - de storm: a dark cloud over a tree bent far over, a branch torn off;
 *  - de bui: a heavy cloud with a dense curtain of rain onto a splashing puddle;
 *  - de bliksem: a night sky in a frame, one forked flash of lightning striking the ground;
 *  - schuilen: Bram dry under a lean-to roof while it rains beside it;
 *  - wegwaaien: a sheet of plywood blown off its stack into the air.
 */

/** The cloud of "het weer" (74 × 40 in its own box), placed in the box x, y, w, h. */
const CLOUD = 'M38 84Q24 84 24 72Q24 60 38 60Q40 44 58 44Q74 44 78 56Q96 54 98 70Q98 84 84 84Z';
function Cloud({ x, y, w, h, fill, shade, depth, shine = PAL.white }: {
  x: number; y: number; w: number; h: number; fill: string; shade: string; depth: string; shine?: string;
}) {
  const sx = w / 74;
  const sy = h / 40;
  return (
    <g transform={`translate(${x - 24 * sx} ${y - 44 * sy}) scale(${sx} ${sy})`}>
      <path d={CLOUD} fill={depth} transform="translate(0 3)" />
      <Shade color={shade} opacity={1} at={[104, 76, 22, 30]}>
        <path d={CLOUD} fill={fill} />
      </Shade>
      <Shine d="M32 68Q34 63 40 62" width={3} opacity={0.6} color={shine} />
    </g>
  );
}

/** One stripe of the windsock: the part of the cone between x0 and x1. */
const SOCK = { x0: 30, x1: 106, top0: 13, top1: 26, bot0: 49, bot1: 40 };
const sockAt = (x: number) => {
  const t = (x - SOCK.x0) / (SOCK.x1 - SOCK.x0);
  return [SOCK.top0 + (SOCK.top1 - SOCK.top0) * t, SOCK.bot0 + (SOCK.bot1 - SOCK.bot0) * t];
};

export default {
  // "waaien": to blow ("het waait": it is windy) — a windsock on its pole, orange and grey stripes,
  // blown out straight to the right; the grass at its foot bends the same way. On the intro card the
  // sock swings up and down in the gusts around its hoop (to and fro, then still).
  'w.waaien': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={40} cy={106} rx={32} ry={3.5} />
      {/* The grass, bent over to the right */}
      <g fill={PAL.leaf}>
        <path d="M14 106Q16 96 26 90Q20 98 22 106Z" />
        <path d="M24 106Q28 94 40 90Q32 98 32 106Z" />
        <path d="M40 106Q44 96 54 93Q47 100 48 106Z" />
        <path d="M52 106Q56 98 64 96Q58 101 59 106Z" />
      </g>
      {/* The pole */}
      <rect x="18" y="12" width="6" height="94" rx="1" fill={PAL.steel} />
      <rect x="21.5" y="12" width="2.5" height="94" fill={PAL.steelDark} opacity=".5" />
      <rect x="16" y="9" width="10" height="5" rx="1.5" fill={PAL.steelDark} />
      {/* The wind: two long gusts under the sock */}
      <g fill="none" stroke={PAL.sky} strokeWidth="3.6">
        <path d="M34 64H86Q96 64 96 56Q96 50 90 50" />
        <path d="M44 78H104" />
      </g>
      <Move kind="wave" turn={12} at={[26, 31]}>
        {/* The frame to the pole and the hoop round the mouth */}
        <path d="M24 15L31 13M24 47L31 49" stroke={PAL.steelDark} strokeWidth="2.6" fill="none" />
        {[0, 1, 2, 3, 4].map((i) => {
          const a = SOCK.x0 + (i * (SOCK.x1 - SOCK.x0)) / 5;
          const b = a + (SOCK.x1 - SOCK.x0) / 5;
          const [ta, ba] = sockAt(a);
          const [tb, bb] = sockAt(b);
          const orange = i % 2 === 0;
          const ma = ta + (ba - ta) * 0.62;
          const mb = tb + (bb - tb) * 0.62;
          return (
            <g key={i}>
              <path d={`M${a} ${ta}L${b} ${tb}V${bb}L${a} ${ba}Z`} fill={orange ? PAL.orange : PAL.mist} stroke={orange ? PAL.orange : PAL.mist} strokeWidth="0.6" />
              <path d={`M${a} ${ma}L${b} ${mb}V${bb}L${a} ${ba}Z`} fill={orange ? PAL.orangeShade : PAL.silverShade} />
            </g>
          );
        })}
        <ellipse cx="30" cy="31" rx="3.6" ry="18.5" fill={PAL.steelDark} />
        <Shine d="M38 18L56 16" width={3} opacity={0.55} />
      </Move>
    </g>
  ),

  // "de storm": the storm (very strong wind) — under a dark storm cloud, a tree bent far over to the
  // right, its crown blown flat, a branch torn off and leaves flying; three heavy gusts.
  'w.storm': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={46} cy={106} rx={34} ry={4} />
      <Cloud x={8} y={6} w={104} h={34} fill="#6c7a86" shade={PAL.steelDark} depth={PAL.slate} shine={PAL.mist} />
      {/* The trunk, bent over */}
      <path d="M30 106Q30 84 50 68Q58 63 66 62L68 68Q60 70 54 74Q42 86 42 106Z" fill={PAL.wood} />
      <path d="M38 106Q38 88 50 76" fill="none" stroke={PAL.woodShade} strokeWidth="2.4" />
      {/* The crown, blown out flat to the right */}
      <Shade color={PAL.greenShade} opacity={1} at={[110, 74, 26, 14]}>
        <g fill={PAL.green}>
          <ellipse cx="82" cy="64" rx="26" ry="11" transform="rotate(10 82 64)" />
          <ellipse cx="66" cy="58" rx="12" ry="9" />
          <ellipse cx="92" cy="74" rx="14" ry="7" transform="rotate(16 92 74)" />
        </g>
      </Shade>
      {/* The torn-off branch and leaves flying */}
      <g transform="rotate(-24 100 90)">
        <path d="M88 90H110" stroke={PAL.woodShade} strokeWidth="3" />
        <path d="M96 90L100 84M104 90L108 95" stroke={PAL.woodShade} strokeWidth="2" />
        <ellipse cx="101" cy="83" rx="4" ry="2.4" fill={PAL.leaf} />
        <ellipse cx="109" cy="96" rx="4" ry="2.4" fill={PAL.leaf} />
      </g>
      <ellipse cx="106" cy="48" rx="4.5" ry="2.6" fill={PAL.leaf} transform="rotate(30 106 48)" />
      {/* Three heavy gusts */}
      <g fill="none" stroke={PAL.sky} strokeWidth="4.4">
        <path d="M10 52H40Q48 52 48 46Q48 41 43 41" />
        <path d="M14 70H34" />
        <path d="M8 86H26Q34 86 34 92Q34 97 29 97" />
      </g>
    </g>
  ),

  // "de bui": the shower (a short, heavy rain) — a heavy blue-grey cloud pouring a dense curtain of
  // rain streaks (not the drops of "de regen") onto a puddle that splashes up.
  'w.bui': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="60" cy="103" rx="46" ry="5.5" fill={PAL.sky} opacity=".35" />
      {/* The curtain of rain */}
      <g stroke={PAL.sky} strokeWidth="3.6">
        {[18, 28, 38, 48, 58, 68, 78, 88, 98].map((x, i) => (
          <g key={x}>
            <path d={`M${x + 2} ${i % 2 ? 52 : 58}l-3 14`} />
            <path d={`M${x - 3} ${i % 2 ? 74 : 80}l-3 14`} />
          </g>
        ))}
      </g>
      {/* Splashes in the puddle */}
      <g fill="none" stroke={PAL.skyShade} strokeWidth="2.4">
        {[28, 60, 92].map((x) => (
          <path key={x} d={`M${x - 6} ${100}L${x - 4} ${96}M${x} ${99}V${94}M${x + 6} ${100}L${x + 4} ${96}`} />
        ))}
      </g>
      <Cloud x={10} y={8} w={100} h={44} fill={PAL.steel} shade={PAL.steelDark} depth={PAL.slate} />
    </g>
  ),

  // "de bliksem": the lightning — the flash itself: a night sky in a frame, one bright forked flash of
  // lightning from the clouds down to the ground, where it strikes with a burst of light. ("Het
  // onweer" is the dark cloud with a cartoon bolt.)
  'w.bliksem': () => {
    const main = 'M54 22L62 38L52 50L66 66L57 78L66 92';
    const forks = 'M62 38L78 46L76 56M52 50L38 58L34 70M66 66L80 72';
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <rect x="10" y="10" width="100" height="100" rx="5" fill={PAL.navy} stroke={PAL.navyRim} strokeWidth="2.6" />
        {/* The clouds along the top and the dark ground */}
        <path d="M10 15Q10 10 15 10H105Q110 10 110 15V24Q100 30 90 25Q80 32 68 26Q56 32 44 26Q32 32 22 25Q16 28 10 24Z" fill={PAL.slate} />
        <path d="M10 94Q36 88 60 92Q84 96 110 90V105Q110 110 105 110H15Q10 110 10 105Z" fill={PAL.greenShade} />
        {/* The glow, the flash and its white-hot core */}
        <g fill="none">
          <path d={`${main}${forks}`} stroke={PAL.yellow} strokeWidth="12" opacity=".3" />
          <path d={forks} stroke={PAL.yellow} strokeWidth="3.4" />
          <path d={main} stroke={PAL.yellow} strokeWidth="6" />
          <path d={main} stroke={PAL.yellowShine} strokeWidth="2.2" />
        </g>
        {/* Where it strikes */}
        <path d={twinkle(66, 93, 11)} fill={PAL.yellow} />
        <path d={twinkle(66, 93, 5)} fill={PAL.yellowShine} />
      </g>
    );
  },

  // "schuilen": to take shelter (wait in a safe place until it is over) — Bram stands dry under a
  // lean-to roof on two posts; the rain from the grey cloud drums on the roof and pours down beside it.
  'w.schuilen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Cloud x={6} y={4} w={104} h={26} fill={PAL.steel} shade={PAL.steelDark} depth={PAL.slate} />
      {/* The rain: out in the open on the left, and onto the roof */}
      <g stroke={PAL.sky} strokeWidth="3.2">
        {[14, 24, 34, 44].map((x, i) => (
          <g key={x}>
            <path d={`M${x + 4} ${i % 2 ? 38 : 44}l-2.4 11`} />
            <path d={`M${x} ${i % 2 ? 62 : 68}l-2.4 11`} />
            <path d={`M${x - 4} ${i % 2 ? 84 : 90}l-2 9`} />
          </g>
        ))}
        <path d="M64 36l-1.6 7M80 34l-1.6 7M96 34l-1.4 6" />
      </g>
      <ellipse cx="28" cy="105" rx="20" ry="3.5" fill={PAL.sky} opacity=".35" />
      {/* The shelter: two posts and a lean-to roof */}
      <rect x="49" y="56" width="4.5" height="52" rx="1" fill={PAL.woodShade} />
      <rect x="106" y="44" width="4.5" height="64" rx="1" fill={PAL.woodShade} />
      <Bust who="bram" x={80} y={130} scale={0.56} bold />
      <path d="M44 58L114 42V49L44 65Z" fill={PAL.clayShade} />
      <path d="M44 54L114 38V44L44 60Z" fill={PAL.clay} />
      <Shine d="M50 55L80 48" width={2.4} opacity={0.5} />
      {/* The water running off its low edge */}
      <path d="M43 68l-1 6M41 78l-1 6" stroke={PAL.sky} strokeWidth="3.2" />
    </g>
  ),

  // "wegwaaien": to blow away — a stack of plywood sheets on the ground; the top sheet has blown off
  // and tumbles through the air to the top right, the wind behind it. On the intro card the sheet
  // lifts off the stack and turns over as it flies (once: it is gone).
  'w.wegwaaien': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={40} cy={105} rx={32} ry={4} />
      {/* The stack */}
      {[0, 1, 2, 3].map((i) => {
        const y = 98 - i * 6;
        return (
          <g key={i}>
            <path d={`M14 ${y}H62L72 ${y - 6}V${y}L62 ${y + 6}Z`} fill={PAL.woodShade} />
            <rect x="14" y={y} width="48" height="6" fill={i % 2 ? PAL.wood : PAL.card} />
            <path d={`M15 ${y + 3}H61`} stroke={PAL.woodShade} strokeWidth="1.2" />
          </g>
        );
      })}
      <path d="M14 80H62L72 74H24Z" fill={PAL.cardLight} />
      {/* The wind */}
      <g fill="none" stroke={PAL.sky} strokeWidth="3.6">
        <path d="M10 46H40Q48 46 48 39Q48 33 42 33" />
        <path d="M12 60H46" />
      </g>
      {/* Its way through the air */}
      <path d="M58 70Q60 54 70 46" fill="none" stroke={PAL.line} strokeWidth="2.4" strokeDasharray="3 5" />
      <Move kind="from" dx={-44} dy={46} once>
        <Move kind="turn" turn={-40} at={[86, 34]}>
          <g transform="rotate(-28 86 34)">
            <path d="M104 30L114 18V23L104 35Z" fill={PAL.woodShade} />
            <rect x="58" y="30" width="46" height="5" fill={PAL.wood} />
            <path d="M58 30H104L114 18H68Z" fill={PAL.cardLight} />
            <Shine d="M70 21H92" width={2.4} opacity={0.6} />
          </g>
        </Move>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
