import { diep } from './hand';
import { PAL } from './kit';

// Two people who touch (the owner, 23 December 2026, on "mantelzorger": "die arm zit niet goed om
// Henk heen"). An arm round someone goes behind their back: draw first the one who holds, with a
// `reach` to behind the other, then the other over it, and then the Fingers on the far shoulder.

/** One finger that comes round the edge of an arm at (0, y): out from behind it, `l` long, `w` thick, its tip a little lower, flat on the sleeve. */
const omArm = (y: number, l: number, w: number, zak: number) => {
  const [t, b] = [y - w / 2, y + w / 2];
  return {
    vorm: `M.6 ${b}C-1.6 ${b} -2.6 ${y + w * 0.3} -2.6 ${y}C-2.6 ${y - w * 0.3} -1.6 ${t} .4 ${t}C${l * 0.3} ${t - 0.3} ${l * 0.62} ${t + zak * 0.3} ${l - w * 0.36} ${t + zak * 0.78}C${l + 0.5} ${t + zak} ${l + 0.7} ${b + zak * 0.92} ${l - w * 0.42} ${b + zak * 0.96}C${l * 0.62} ${b + zak * 0.7} ${l * 0.3} ${b + zak * 0.1} .6 ${b}Z`,
    nagel: `M${l - w * 0.95} ${t + zak * 0.78 + w * 0.2}C${l - w * 0.3} ${t + zak * 0.86 + w * 0.12} ${l + 0.1} ${t + zak + w * 0.24} ${l - 0.05} ${y + zak * 0.94}C${l - w * 0.3} ${y + zak * 0.95 + w * 0.14} ${l - w * 0.7} ${y + zak * 0.9 + w * 0.08} ${l - w} ${y + zak * 0.84 - w * 0.02}Z`,
    plooi: `M${l * 0.42} ${t + zak * 0.2 + w * 0.2}q.7 ${w * 0.3} 0 ${w * 0.56}`,
  };
};

/** The hand of an arm round someone's back, on the far upper arm: only the four fingers come round its outer
 *  edge, close together, the index finger on top. (x, y) is that edge at the middle of the hand; `turn` the
 *  slope of the edge; `r` for an arm on the picture's right. */
export function Fingers({ x, y, turn = 0, s = 1, r = false, skin }: { x: number; y: number; turn?: number; s?: number; r?: boolean; skin: [string, string] }) {
  const lijn = diep(skin[1]);
  const f = [omArm(-7, 13.4, 5, 2.2), omArm(-2.3, 15.4, 5, 2.4), omArm(2.4, 14.4, 4.8, 2.4), omArm(6.7, 11, 4.2, 2)];
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${r ? -s : s} ${s})`} strokeLinecap="round" strokeLinejoin="round">
      <path className="pic-fine" d="M1 -8.5C6 -9 12 -6 15.5 -2L16.6 3L13 9.6L2 9.8Z" fill="#000" opacity=".16" transform="translate(.8 1.4)" />
      {f.map((v) => (
        <g key={v.vorm}>
          <path d={v.vorm} fill={skin[0]} stroke={lijn} strokeWidth=".45" />
          <path className="pic-fine" d={v.nagel} fill="#f3cdbd" opacity=".8" />
          <path className="pic-fine" d={v.plooi} fill="none" stroke={lijn} strokeWidth=".5" opacity=".6" />
        </g>
      ))}
    </g>
  );
}

export const SLEEVE = {
  amina: [PAL.green, PAL.greenShade], bram: [PAL.blue, PAL.blueShade], henk: [PAL.navyLight, PAL.navy],
} satisfies Record<string, [string, string]>;
