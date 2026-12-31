import { Bust } from './bust';
import { Film } from './film';
import { Handshake } from './handen';
import { SKIN } from './kit';
import { SLEEVE } from './samen';

/** Two people shaking hands at chest height, the forearms nearly level and the elbows at their sides. */
const Schudden = ({ left, right, dy = 0 }: { left: keyof typeof SLEEVE; right: keyof typeof SLEEVE; dy?: number }) => (
  <g>
    <Bust who={left} x={20} y={122} scale={0.64} expr="pleased" reach={[{ side: 'r', x: 47, y: 109 + dy, elbow: [40, 119 + dy / 3], ownHand: <g /> }]} />
    <Bust who={right} x={100} y={122} scale={0.64} expr="pleased" flip reach={[{ side: 'l', x: 73, y: 109 + dy, elbow: [80, 119 + dy / 3], ownHand: <g /> }]} />
    <clipPath id={`shake-${left}-${right}`}><path d="M43 80H77V122H43Z" /></clipPath>
    <g clipPath={`url(#shake-${left}-${right})`}><Handshake x={60} y={107 + dy} s={0.62} left={SKIN[left]} right={SKIN[right]} leftSleeve={SLEEVE[left]} rightSleeve={SLEEVE[right]} /></g>
  </g>
);
/** Two people shake hands; with `once` the hands go up and down on the intro card. */
export function ShakeHands({ left, right, once }: { left: keyof typeof SLEEVE; right: keyof typeof SLEEVE; once?: boolean }) {
  return once ? <Film ms={2200} draw={(t) => <Schudden left={left} right={right} dy={-6 * Math.sin(3 * Math.PI * t) ** 2 * (1 - t / 2)} />} /> : <Schudden left={left} right={right} />;
}
