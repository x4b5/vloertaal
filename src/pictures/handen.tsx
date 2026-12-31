import type { ReactNode } from 'react';
import { digit } from './handMeer';
import { Hand, PAL, SKIN, Shade, limb, r1, type HandPose, type Pt } from './kit';

/**
 * Two hands round a mug (24 December 2026, the owner: "de mok wordt niet juist vastgehouden"): the
 * fingers lie across the front from both sides, the thumbs up along the rim, the wrists low, and the
 * forearms come in from the elbows. (x, y) is the middle of the mug, 24 wide at scale 1; `elbow` how
 * far the elbows are out and down.
 */
export function MokInHanden({ x, y, s = 1, skin, sleeve, color = [PAL.red, PAL.redShade], elbow = [31, 25] }: {
  x: number; y: number; s?: number; skin: [string, string]; sleeve?: [string, string]; color?: [string, string]; elbow?: Pt;
}) {
  const [sk, sh] = skin;
  const side = (m: number) => (
    <g key={m} transform={`scale(${m} 1)`}>
      <path d={limb(elbow, [17.4, 9], 11.5, 9.4)} fill={sleeve ? sleeve[m > 0 ? 1 : 0] : sk} />
      {sleeve && <path d={limb([20, 11], [17, 8.6], 10.6, 10.2)} fill={sleeve[1]} />}
      {/* The back of the hand against the mug's side */}
      <path d="M19.6 10.6Q20.4 1 15.6 -7Q12.6 -9.6 10 -7V9.6Q13 13.6 17 13.4Z" fill={sk} />
      {/* The thumb up along the rim, then the four fingers across the front */}
      <path d={digit([15, -3], [14.6, -9], [10.6, -12.4], 5, 4.2)} fill={sk} />
      {[-4.6, -0.2, 4.2, 8.2].map((fy, i) => {
        const d = digit([14.6, fy + 1], [8, fy - 0.6], [[3.4, 2.2, 2.8, 4.6][i], fy + 0.8], 4.7, 3.9);
        return <g key={fy}><path d={d} fill={sk} stroke={sh} strokeWidth="1.1" paintOrder="stroke" /></g>;
      })}
      <path d="M19.6 10.6Q20.4 1 15.6 -7Q13.6 -8.6 12.4 -6V9.6Q14 12 17 13.4Z" fill={sk} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d="M-12 -12.4V9Q-12 13.4 -7.6 13.4H7.6Q12 13.4 12 9V-12.4Z" fill={color[0]} />
      <path d="M7 -12.4H12V9Q12 13.4 7.6 13.4H4Q7 11 7 8Z" fill={color[1]} />
      <ellipse cx="0" cy="-12.4" rx="12" ry="3.2" fill={color[1]} />
      <ellipse cx="0" cy="-12.2" rx="9.8" ry="2.2" fill={PAL.brown} />
      {side(-1)}
      {side(1)}
    </g>
  );
}

/** The steam over a mug: two soft lines, `h` tall, from (x, y) up. */
export const Damp = ({ x, y, h = 14 }: { x: number; y: number; h?: number }) => (
  <path d={[-4, 4].map((d) => `M${x + d} ${y}q-3.6 ${-h / 4} 0 ${-h / 2}t0 ${-h / 2}`).join('')} fill="none" stroke={PAL.line} strokeWidth="2.6" strokeLinecap="round" />
);


/** A hand that scratches, seen from above: the bent fingers' tips at (x, y), the arm up and out of the card. */
export function KrabHand({ x, y, s = 1, rotate = 0, skin, sleeve }: { x: number; y: number; s?: number; rotate?: number; skin: [string, string]; sleeve: [string, string] }) {
  const [sk, sh] = skin;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`} strokeLinejoin="round">
      <path d="M-10 -52H11L14 -120H-13Z" fill={sleeve[0]} />
      <path d="M-10.6 -52H11.6L11.4 -59H-10.4Z" fill={sleeve[1]} />
      <path d={digit([-10, -34], [-20, -24], [-16.4, -12], 8, 6)} fill={sk} stroke={sh} strokeWidth="1.2" paintOrder="stroke" />
      <path d="M-9 -53H9.6Q11 -44 14.6 -36Q17 -28 14 -24H-11Q-15 -30 -12 -38Q-9.6 -46 -9 -53Z" fill={sk} />
      {[-9, -2.8, 3.6, 9.8].map((fx, i) => {
        const tip = [-1.6, 0.4, -0.2, -3.4][i];
        return (
          <g key={fx}>
            <path d={digit([fx, -26], [fx + 3.4, -14], [fx - 0.6, tip - 2.6], 7.4, 5.4)} fill={sk} stroke={sh} strokeWidth="1.2" paintOrder="stroke" />
            <path d={`M${fx - 2} ${tip - 4.4}Q${fx - 0.6} ${tip + 1.6} ${fx + 1} ${tip - 4.2}Z`} fill="#fff" opacity=".55" />
          </g>
        );
      })}
    </g>
  );
}

/**
 * An arm for a bust without `reach` (StrangerBust): the upper arm from the shoulder, the forearm and
 * the kit's hand, drawn over the body. The upper arm has the sleeve's own colour, so no ball shows.
 */
export function ArmErbij({ from, elbow, to, w = 12, pose = 'side', rotate, scale = 0.5, mirror, skin = SKIN.henk, sleeve, children }: {
  from: Pt; elbow: Pt; to: Pt; w?: number; pose?: HandPose; rotate: number; scale?: number; mirror?: boolean;
  skin?: [string, string]; sleeve: [string, string]; children?: ReactNode;
}) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={limb(from, elbow, w, w * 0.88)} fill={sleeve[0]} />
      {children}
      <path d={limb(elbow, to, w * 0.88, w * 0.72)} fill={sleeve[0]} />
      <Hand pose={pose} x={to[0]} y={to[1]} rotate={rotate} scale={scale} mirror={mirror} skin={skin} sleeve={sleeve} arm={8} />
    </g>
  );
}

/**
 * Two hands shaking, seen from the side, centred on (x, y), about 100 wide at s = 1 (second pass,
 * 5 December 2026: two hands clasped, no bars). The left person's hand is in front: we see its back,
 * from the wrist to its knuckles. The right person's hand is behind it, palm to palm: its thumb lies
 * over the top of the front hand and its four fingers come round under the front hand and curl up
 * onto its back, each with a shadow under it, so the clasp reads at once. Forearms with a sleeve
 * and a darker cuff from both sides.
 */
export function Handshake({ x = 60, y = 70, s = 1, rotate = 0, left = SKIN.henk, right = SKIN.jada, leftSleeve, rightSleeve }: {
  x?: number; y?: number; s?: number; rotate?: number;
  /** Skin [base, shade] of the hand from the left (in front) and from the right (behind). */
  left?: [string, string]; right?: [string, string];
  /** Sleeve [cloth, cuff] of each arm; omitted = a bare forearm. */
  leftSleeve?: [string, string]; rightSleeve?: [string, string];
}) {
  const arm = (a: Pt, b: Pt, skin: [string, string], sleeve?: [string, string]) => (
    <>
      <path d={limb(a, b, 17, 14.6)} fill={sleeve ? sleeve[0] : skin[0]} />
      {sleeve && <path d={limb([b[0] + (a[0] - b[0]) * 0.18, b[1] + (a[1] - b[1]) * 0.18], b, 15.6, 15)} fill={sleeve[1]} />}
    </>
  );
  // The right hand's fingers round the front hand: [base x, tip x, tip y], from the index finger
  const fingers: [number, number, number][] = [[7, -0.6, 2.4], [1.6, -6.6, 0.4], [-3.8, -12, 1.6], [-9, -16.2, 4.4]];
  /** A finger (or the thumb) from a to its round tip at b, with a shadow on the front hand under it and a nail. */
  const curl = (a: Pt, b: Pt, w0: number, w1: number, k: string) => {
    const d = k === 't' ? digit([14.4, -7], [4, -14], [-6.4, -9.4], 8, 5.6) : limb(a, b, w0, w1);
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const u: Pt = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
    return (
      <g key={k}>
        <g transform="translate(-0.6 1.6)" opacity=".9">
          <path d={d} fill={left[1]} />
          {k !== 't' && <circle cx={r1(b[0])} cy={r1(b[1])} r={r1(w1 / 2)} fill={left[1]} />}
        </g>
        <path d={d} fill={right[0]} />
        {k !== 't' && <circle cx={r1(b[0])} cy={r1(b[1])} r={r1(w1 / 2)} fill={right[0]} />}
        {k !== 't' && <circle cx={r1(a[0])} cy={r1(a[1])} r={r1(w0 / 2)} fill={right[0]} />}
        <ellipse className="pic-fine" cx={r1(b[0] - u[0] * 1.6)} cy={r1(b[1] - u[1] * 1.6)} rx={r1(w1 * 0.26)} ry={r1(w1 * 0.36)} fill="#fff" opacity=".2" transform={`rotate(${r1((Math.atan2(u[1], u[0]) * 180) / Math.PI + 90)} ${r1(b[0] - u[0] * 1.6)} ${r1(b[1] - u[1] * 1.6)})`} />
      </g>
    );
  };
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) rotate(${rotate}) scale(${s})`}>
      {/* The right arm and the heel of its hand (behind) */}
      {arm([54, 12], [22, 3], right, rightSleeve)}
      <path d="M26 -3C21 -5.4 17 -9.4 11 -9.8Q6 -10 5.4 -5L5 7.4Q5.4 12.4 10 12.6C15 12.8 19 11.6 25 11.6Z" fill={right[0]} />
      <path d="M25.4 7.6C19 7.6 15 8 10 8Q7 8.2 6.6 10.4Q7.4 12.6 10 12.6C15 12.8 19 11.6 25 11.6Z" fill={right[1]} opacity=".7" />
      {/* The left arm and the back of its hand (in front), from the wrist to the knuckles */}
      {arm([-54, 12], [-22, 3], left, leftSleeve)}
      <Shade color={left[1]} opacity={0.8} at={[4, 16, 30, 7]}>
        <path d="M-26 -3C-19 -5.4 -12 -9.8 -3 -9.8L7.6 -9.4Q11.6 -9 11.4 -5.6Q12.6 -2.6 11.4 0.6Q12.4 3.6 11 6.6Q11.8 9.6 9.2 10.6C-2 11.6 -14 11.4 -25 11.6Z" fill={left[0]} />
      </Shade>
      {/* The right hand's four fingers round under the front hand, curled up onto its back */}
      {fingers.map(([bx, tx, ty], i) => curl([bx, 11.8], [tx, ty], 6.2, 5.2, `f${i}`))}
      {/* The right hand's thumb over the top of the front hand */}
      {curl([13.6, -8.4], [-6.4, -9.8], 7.4, 6.2, 't')}
    </g>
  );
}
