import { doosVliegt, dozenInWind } from '../echt/veertiende';
import { onweer } from '../echt/negende';
import { afdak, afdakdak } from '../echt/dagding';
import { Wolk } from '../echt/vast';
import type { JSX } from 'react';
import { Ground, Move, PAL, r1, Shine } from '../kit';
import { Figure } from '../bust';
import { Kruin } from '../echt/groen';
import { Film } from '../film';
import { recht } from '../gang';
import { Valt } from '../film';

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

/** One stripe of the windsock: the part of the cone between x0 and x1. */
const SOCK = { x0: 30, x1: 106, top0: 13, top1: 26, bot0: 49, bot1: 40 };
const sockAt = (x: number) => {
  const t = (x - SOCK.x0) / (SOCK.x1 - SOCK.x0);
  return [SOCK.top0 + (SOCK.top1 - SOCK.top0) * t, SOCK.bot0 + (SOCK.bot1 - SOCK.bot0) * t];
};

const MS = 4200;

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
      <Film ms={MS} draw={(t) => {
        // The cloth flaps: a wave runs to its loose end
        const golf = (x: number) => (t >= 1 ? 0 : ((x - SOCK.x0) / 76) ** 1.3 * 7 * Math.sin((x - SOCK.x0) / 22 - t * Math.PI * 11) * Math.min(1, (1 - t) * 6));
        return <>
        {/* The frame to the pole and the hoop round the mouth */}
        <path d="M24 15L31 13M24 47L31 49" stroke={PAL.steelDark} strokeWidth="2.6" fill="none" />
        {[0, 1, 2, 3, 4].map((i) => {
          const a = SOCK.x0 + (i * (SOCK.x1 - SOCK.x0)) / 5;
          const b = a + (SOCK.x1 - SOCK.x0) / 5;
          const [ta, ba] = sockAt(a).map((y) => r1(y + golf(a)));
          const [tb, bb] = sockAt(b).map((y) => r1(y + golf(b)));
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
      </>;
      }} />
    </g>
  ),

  // "de storm": the storm (very strong wind) — under a dark storm cloud, a tree bent far over to the
  // right, its crown blown flat, a branch torn off and leaves flying; three heavy gusts.
  // On the intro card the gusts blow, and the branch and the leaves fly off.
  'w.storm': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={46} cy={106} rx={34} ry={4} />
      <Wolk x={8} y={6} w={104} h={34} fill="#6c7a86" shade={PAL.steelDark} depth={PAL.slate} shine={PAL.mist} />
      {/* The whole tree gives way in every gust and swings back a little */}
      <Film ms={MS} draw={(t) => {
        const w = t < 1 ? 7 * Math.sin(t * Math.PI * 6) ** 2 * Math.sin(t * Math.PI) - 3 * Math.sin(t * Math.PI * 12) * (1 - t) : 0;
        return (
          <g transform={`translate(0 106) skewX(${r1(-w)}) scale(1 ${(1 - w / 160).toFixed(3)}) translate(0 -106)`}>
      {/* The trunk, bent over */}
      <path d="M30 106Q30 84 50 68Q58 63 66 62L68 68Q60 70 54 74Q42 86 42 106Z" fill={PAL.wood} />
      <path d="M38 106Q38 88 50 76" fill="none" stroke={PAL.woodShade} strokeWidth="2.4" />
      {/* The crown, blown out flat to the right */}
      <Kruin bollen={[[64, 58, 10], [78, 60, 11], [92, 65, 11], [102, 72, 8], [86, 72, 7]]} />
          </g>
        );
      }} />
      {/* The torn-off branch and leaves flying */}
      <Film ms={MS} draw={(t) => {
        const q = recht(t, 0.2, 0.9);
        return <g transform={`translate(${r1(-34 * (1 - q))} ${r1(-22 * (1 - q * q))}) rotate(${r1(-24 - 250 * (1 - q))} 100 90)`}>
        <path d="M88 90H110" stroke={PAL.woodShade} strokeWidth="3" />
        <path d="M96 90L100 84M104 90L108 95" stroke={PAL.woodShade} strokeWidth="2" />
        <ellipse cx="101" cy="83" rx="4" ry="2.4" fill={PAL.leaf} />
        <ellipse cx="109" cy="96" rx="4" ry="2.4" fill={PAL.leaf} />
      </g>;
      }} />
      <ellipse cx="106" cy="48" rx="4.5" ry="2.6" fill={PAL.leaf} transform="rotate(30 106 48)" />
      {/* Three heavy gusts */}
      <Film ms={MS} draw={(t) => (
      <g fill="none" stroke={PAL.sky} strokeWidth="4.4" strokeDasharray={t < 1 ? '34 90' : undefined} strokeDashoffset={t < 1 ? r1(34 - ((t * 3) % 1) * 90) : undefined}>
        <path d="M10 52H40Q48 52 48 46Q48 41 43 41" />
        <path d="M14 70H34" />
        <path d="M8 86H26Q34 86 34 92Q34 97 29 97" />
      </g>
      )} />
    </g>
  ),

  // "de bui": the shower (a short, heavy rain) — a heavy blue-grey cloud pouring a dense curtain of
  // rain streaks (not the drops of "de regen") onto a puddle that splashes up.
  // On the intro card the rain pours down.
  'w.bui': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="60" cy="103" rx="46" ry="5.5" fill={PAL.sky} opacity=".35" />
      {/* The curtain of rain */}
      <Valt h={44} dx={-10} n={6} vak={[0, 42, 120, 56]}><g stroke={PAL.sky} strokeWidth="3.6">
        {[18, 28, 38, 48, 58, 68, 78, 88, 98].map((x, i) => (
          <g key={x}>
            <path d={`M${x + 2} ${i % 2 ? 52 : 58}l-3 14`} />
            <path d={`M${x - 3} ${i % 2 ? 74 : 80}l-3 14`} />
          </g>
        ))}
      </g></Valt>
      {/* Splashes in the puddle */}
      <g fill="none" stroke={PAL.skyShade} strokeWidth="2.4">
        {[28, 60, 92].map((x) => (
          <path key={x} d={`M${x - 6} ${100}L${x - 4} ${96}M${x} ${99}V${94}M${x + 6} ${100}L${x + 4} ${96}`} />
        ))}
      </g>
      <Wolk x={10} y={8} w={100} h={44} fill={PAL.steel} shade={PAL.steelDark} depth={PAL.slate} />
    </g>
  ),

  // "de bliksem": the lightning — the flash itself: a night sky in a frame, one bright forked flash of
  // lightning from the clouds down to the ground. ("Het onweer" is the dark cloud with a bolt.)
  'w.bliksem': () => <Film ms={3000} draw={(t) => onweer(t < 0.1 || (t > 0.24 && t < 0.33) || (t > 0.5 && t < 0.6) || t > 0.78)} />,

  // "schuilen": to take shelter (wait in a safe place until it is over) — Bram stands dry under a
  // lean-to roof on two posts; the rain from the grey cloud drums on the roof and pours down beside it.
  'w.schuilen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Wolk x={6} y={4} w={104} h={26} fill={PAL.steel} shade={PAL.steelDark} depth={PAL.slate} />
      {/* The rain: out in the open on the left, and onto the roof */}
      <g stroke={PAL.sky} strokeWidth="3.2">
        <Valt h={23} dx={-4} n={6} ms={3400} vak={[0, 32, 58, 70]}>
        {[14, 24, 34, 44].map((x, i) => (
          <g key={x}>
            <path d={`M${x + 4} ${i % 2 ? 38 : 44}l-2.4 11`} />
            <path d={`M${x} ${i % 2 ? 62 : 68}l-2.4 11`} />
            <path d={`M${x - 4} ${i % 2 ? 84 : 90}l-2 9`} />
          </g>
        ))}
        </Valt>
        <Valt h={12} dx={-2.6} n={8} ms={3400} vak={[56, 30, 50, 14]}>
        <path d="M64 36l-1.6 7M80 34l-1.6 7M96 34l-1.4 6" />
        </Valt>
      </g>
      <ellipse cx="28" cy="105" rx="20" ry="3.5" fill={PAL.sky} opacity=".35" />
      {/* The shelter: two posts and a lean-to roof */}
      {afdak()}
      <Figure who="bram" x={82} y={106} s={0.5} step={0.08} expr="neutral" />
      {afdakdak()}
      {/* The water running off its low edge */}
      <path d="M43 68l-1 6M41 78l-1 6" stroke={PAL.sky} strokeWidth="3.2" />
    </g>
  ),

  // "wegwaaien": to blow away — a closed box stays, an empty one and sheets of paper fly off to the top
  // right, the wind behind them. On the intro card the box lifts off and turns over (once: it is gone).
  'w.wegwaaien': () => (
    <g>
      {dozenInWind()}
      <Move kind="from" dx={-44} dy={46} once>
        <Move kind="turn" turn={-40} at={[84, 30]}>{doosVliegt()}</Move>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
