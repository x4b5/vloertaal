import { r1 } from './kit';

/**
 * Two hands that hold each other, for whole figures (25 December 2026, the owner on "helpen": "de handen zijn nog
 * niet goed"): the kit's big `Handshake` made small gave loose fingers and a second pair of sleeves. Give the two
 * wrists, in picture units; the arms of the figures end there without a hand (`hand={false}`). `left` is the
 * skin [base, shade] of the hand in front, `right` of the one whose fingers come round it.
 */
export function Greep({ from: [ax, ay], to: [bx, by], left, right, s = 1 }: {
  from: [number, number]; to: [number, number]; left: [string, string]; right: [string, string]; s?: number;
}) {
  const turn = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
  // As long as the way between the wrists
  const k = Math.hypot(bx - ax, by - ay) / 16;
  const fingers = [0, 1, 2, 3].map((i) => `M${r1(4 - 2 * i)} 4.2Q${r1(3.2 - 2 * i)} 1.8 ${r1(1.8 - 2 * i)} ${[0.4, 0, 0.3, 1][i]}`);
  return (
    <g transform={`translate(${r1((ax + bx) / 2)} ${r1((ay + by) / 2)}) rotate(${r1(turn)}) scale(${r1(k * 100) / 100} ${s})`} strokeLinecap="round" fill="none">
      {/* The hand behind, from its wrist to the heel of the front one */}
      <path d="M9 -2.7C6.4 -2.8 4.6 -4.4 2 -4.8L-3 -3.6L-3.4 3.6L3 5C5.6 4.8 7 3 9 2.7Z" fill={right[0]} />
      <path d="M9 1.2C6.6 1.6 5 3.4 2.4 3.6L3 5C5.6 4.8 7 3 9 2.7Z" fill={right[1]} opacity=".7" />
      {/* The hand in front: its back, the knuckles, the thumb over the top */}
      <path d="M-9 -2.7C-6.4 -2.9 -5 -4.3 -2 -4.5C1 -4.7 3.8 -4.2 4.7 -2.4C5.4 -.6 5 2.4 3.6 3.6C1 4.6 -2 4.4 -4 3.8C-6 3.2 -7 2.8 -9 2.7Z" fill={left[0]} />
      <path d="M-9 1.4C-6.4 1.6 -4 2.8 -1 2.8C1.6 2.8 3.8 2.2 4.9 .6C4.8 2 4.4 3 3.6 3.6C1 4.6 -2 4.4 -4 3.8C-6 3.2 -7 2.8 -9 2.7Z" fill={left[1]} opacity=".7" />
      {/* The other hand's four fingers, from below onto its back */}
      {fingers.map((d) => (
        <g key={d}>
          <path d={d} stroke={right[1]} strokeWidth="2.5" />
          <path d={d} stroke={right[0]} strokeWidth="1.9" />
        </g>
      ))}
      {/* And its thumb, over the top */}
      <path d="M5.6 -3.2Q2.6 -5 -1.6 -3.2" stroke={right[1]} strokeWidth="3" />
      <path d="M5.8 -3.4Q2.6 -5.3 -1.5 -3.5" stroke={right[0]} strokeWidth="2.3" />
    </g>
  );
}
