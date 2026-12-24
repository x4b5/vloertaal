import { Handshake } from './handen';
import { Move, PAL, SKIN } from './kit';
import { Bust } from './bust';

// Two people who touch (the owner, 23 December 2026, on "mantelzorger": "die arm zit niet goed om
// Henk heen"). An arm round someone goes behind their back: draw first the one who holds, with a
// `reach` to behind the other, then the other over it, and then the Fingers on the far shoulder.

/** The four fingers of an arm round someone's back, over the far shoulder: (x, y) is the top of the
 *  shoulder, `turn` the way the shoulder slopes (positive for a shoulder on the picture's right). */
export function Fingers({ x, y, turn = 0, s = 1, skin }: { x: number; y: number; turn?: number; s?: number; skin: [string, string] }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`} fill="none" strokeLinecap="round">
      {[-6.6, -2.2, 2.2, 6.6].map((d, i) => {
        const f = `M${d * 0.9} -1L${d} ${[5, 7.6, 7.8, 6][i]}`;
        return (
          <g key={d}>
            <path d={f} stroke={skin[1]} strokeWidth="5" />
            <path d={f} stroke={skin[0]} strokeWidth="3.8" />
          </g>
        );
      })}
    </g>
  );
}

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
