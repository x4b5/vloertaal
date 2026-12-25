import { diep } from './hand';
import { Handshake } from './handen';
import { Move, PAL, SKIN } from './kit';
import { Bust } from './bust';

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
      <path className="pic-fine" d="M1 -8.500C6 -9 12 -6 15.500 -2L16.600 3L13 9.600L2 9.800Z" fill="#000" opacity=".16" transform="translate(.8 1.4)" />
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

/** One whole sleeve of an arm that leans on a table: the outline `d` from the shoulder round the elbow to the wrist, and its folds. */
export const Leunmouw = ({ d, c, plooi }: { d: string; c: [string, string]; plooi?: string }) => (
  <>
    <path d={d} fill={c[0]} stroke={c[1]} strokeWidth=".5" strokeLinejoin="round" />
    {plooi && <path className="pic-fine" d={plooi} fill="none" stroke={c[1]} strokeWidth="1.1" strokeLinecap="round" />}
  </>
);

const SLEEVE = {
  amina: [PAL.green, PAL.greenShade], bram: [PAL.blue, PAL.blueShade], henk: [PAL.navyLight, PAL.navy],
} satisfies Record<string, [string, string]>;

/** Two people shaking hands at chest height, the forearms nearly level and the elbows at their sides. */
export function ShakeHands({ left, right, once }: { left: keyof typeof SLEEVE; right: keyof typeof SLEEVE; once?: boolean }) {
  const hands = <Handshake x={60} y={107} s={0.62} left={SKIN[left]} right={SKIN[right]} leftSleeve={SLEEVE[left]} rightSleeve={SLEEVE[right]} />;
  return (
    <g>
      <Bust who={left} x={20} y={122} scale={0.64} expr="pleased" reach={[{ side: 'r', x: 47, y: 109, elbow: [40, 119], ownHand: <g /> }]} />
      <Bust who={right} x={100} y={122} scale={0.64} expr="pleased" flip reach={[{ side: 'l', x: 73, y: 109, elbow: [80, 119], ownHand: <g /> }]} />
      <clipPath id={`shake-${left}-${right}`}><path d="M43 90H77V122H43Z" /></clipPath>
      <g clipPath={`url(#shake-${left}-${right})`}>{once ? <Move kind="from" dy={6} once>{hands}</Move> : hands}</g>
    </g>
  );
}
