import { zonnetube } from '../echt/slotronde3';
import { drinkfles } from '../echt/klusspul';
import { soft } from '../licht';
import { Zon } from '../echt/vast';
import type { JSX } from 'react';
import { PAL, r1, Shine } from '../kit';
import { Bust } from '../bust';
import { Film } from '../film';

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
            <Zon x={cx} y={cy} r={6.4} />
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
      <Bust who="jada" x={60} y={132} scale={0.9} emotion="tired" bold />
      {/* The drops, placed in the bust's own box: by the temples, on a cheek, two flying off */}
      <g transform="translate(60 132) scale(0.9) translate(-60 -134)">
        <Film ms={4200} draw={(t) => (
          <>
            {[[56, 53, 1.7], [63, 51.5, 1.5], [70, 54, 1.7], [49.5, 66, 1.8], [55, 76, 1.6], [74.5, 71, 1.7]].map(([x, y, r], i) => {
              // Each drop swells, runs down over the skin and is gone; the next one follows
              const f = 0.4 + (i % 3) * 0.12;
              const q = (((t - 1) * 2 + f) % 1 + 1) % 1;
              return <g key={i} transform={`translate(${x} ${r1(y + (t >= 1 ? 0 : (q - f) * 9))}) scale(${(t >= 1 ? 1 : Math.min(1, q * 4, (1 - q) * 5)).toFixed(2)}) translate(${-x} ${-y})`}>{drop(x, y, r)}</g>;
            })}
          </>
        )} />
      </g>
    </g>
  ),

  // "de waterfles": the water bottle — a tall reusable drinking bottle: a clear body with cool water
  // in it, a grey screw cap with a carry loop on top. Not the baby bottle of "de fles".
  'w.waterfles': () => drinkfles(),
  'w.zonnebrand': () => zonnetube(),

  // "de zonnesteek": the sunstroke (ill from too much sun and heat) — Henk, bareheaded, ill and red in
  // the face, under a hard sun whose long rays hit his head. A memory picture ('hook').
  'w.zonnesteek': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="henk" x={70} y={128} scale={0.74} emotion="sick" tilt={-6} bold />
      {/* The flushed face: red cheeks and forehead, in the bust's own box */}
      <g transform="translate(70 128) scale(0.74) translate(-60 -134) rotate(-6 60 96)" fill={soft('#d8402c')}>
        <ellipse cx="68" cy="69" rx="8" ry="7.4" opacity=".62" />
        <ellipse cx="48.6" cy="69" rx="4.8" ry="7" opacity=".62" />
        <ellipse cx="57" cy="47.6" rx="13" ry="7.6" opacity=".5" />
      </g>
      {/* The sun and its long rays on his head */}
      <Zon x={26} y={26} r={16} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
