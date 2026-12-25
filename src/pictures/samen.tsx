import { Vinger, diep, type Huid } from './hand';
import { Handshake } from './handen';
import { Move, PAL, SKIN } from './kit';
import { Bust } from './bust';

// Two people who touch (the owner, 23 December 2026, on "mantelzorger": "die arm zit niet goed om
// Henk heen"). An arm round someone goes behind their back: draw first the one who holds, with a
// `reach` to behind the other, then the other over it, and then the Fingers on the far shoulder.

/** The four fingers of an arm round someone's back, over the far shoulder: (x, y) is the top of the
 *  shoulder, `turn` the way the shoulder slopes (positive for a shoulder on the picture's right). */
export function Fingers({ x, y, turn = 0, s = 1, skin }: { x: number; y: number; turn?: number; s?: number; skin: [string, string] }) {
  const huid: Huid = { s: skin[0], sh: skin[1], lijn: diep(skin[1]) };
  // Four lengths, from the index finger to the little finger; the knuckles just come over the shoulder
  const f: [number, number, number][] = [[-6, 9.6, 4.9], [-1.9, 11.8, 5.1], [2.3, 11, 4.9], [6.2, 7.6, 4.3]];
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${turn < 0 ? -s : s} ${s})`}>
      <path d="M-8.4 .6C-9 -3 -7 -5.4 -3.4 -5.8C.6 -6.4 5.4 -5.8 7.6 -3.4C8.8 -2 8.8 -.4 8.4 1Z" fill={skin[1]} />
      {f.map(([d, l, w]) => <Vinger key={d} q={[[d * 0.86, -3.4], [d * 0.94, l * 0.24], [d * 1.02, l * 0.6], [d * 1.12, l]]} w={w} huid={huid} nagel={0.1} plooi knok />)}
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
