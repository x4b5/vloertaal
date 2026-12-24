import type { ReactNode } from 'react';
import { Hand, PAL, SKIN, digit, limb, type HandPose, type Pt } from './kit';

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
