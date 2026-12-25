import type { ReactNode } from 'react';
import { Hand, r1, type HandPose, type Pt } from './kit';

/**
 * A bare forearm and its hand as one shape (25 December 2026, the owner: "de poppetjes en lichamen heel
 * kritisch nakijken"): a `limb` with a kit hand laid on its end looked like a pole with a glove. The arm is full
 * below the elbow and runs out to exactly the hand's own wrist. `from` is the elbow, `to` the wrist; the hand goes
 * straight on, `bend` turns it. `children` lie on the skin, under the hand (spots, a band).
 */
export function Onderarm({ from, to, pose = 'side', bend = 0, scale = 0.7, mirror = false, skin, full = 1.75, children }: {
  from: Pt; to: Pt; pose?: HandPose; bend?: number; scale?: number; mirror?: boolean; skin: [string, string];
  /** How thick the arm is at its fullest, against the wrist. */
  full?: number; children?: ReactNode;
}) {
  const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
  const l = Math.hypot(dx, dy) || 1;
  const u: Pt = [dx / l, dy / l];
  const n: Pt = [-u[1], u[0]];
  const side = pose === 'side' || pose === 'press' || pose === 'pinch' || pose === 'slaap';
  const w = (side ? 6.4 : 7.2) * scale;
  const at = (t: number, o: number) => `${r1(from[0] + dx * t + n[0] * o)} ${r1(from[1] + dy * t + n[1] * o)}`;
  // The half widths at the elbow and where the muscle is
  const [e, m] = [w * full * 0.94, w * full * 1.04];
  const over = 1 + (1.5 * scale) / l;
  const edge = (k: number) => [`${at(0, k * e)}`, `C${at(0.14, k * m)} ${at(0.3, k * m)} ${at(0.46, k * m * 0.92)}C${at(0.66, k * (m + w) * 0.42)} ${at(0.84, k * w)} ${at(over, k * w)}`];
  const back = (k: number) => `C${at(0.84, k * w)} ${at(0.66, k * (m + w) * 0.42)} ${at(0.46, k * m * 0.92)}C${at(0.3, k * m)} ${at(0.14, k * m)} ${at(0, k * e)}`;
  // The shade lies on the side away from the light (from the top left)
  const dark = n[0] * 0.5 + n[1] > 0 ? 1 : -1;
  const [a0, a1] = edge(1);
  const [d0, d1] = edge(dark);
  return (
    <g>
      <path d={`M${a0}${a1}L${at(over, -w)}${back(-1)}Z`} fill={skin[0]} />
      <path d={`M${d0}${d1}L${at(over, dark * w * 0.5)}C${at(0.8, dark * w * 0.45)} ${at(0.6, dark * m * 0.4)} ${at(0.4, dark * m * 0.42)}C${at(0.25, dark * m * 0.4)} ${at(0.1, dark * m * 0.5)} ${at(0, dark * e * 0.5)}Z`} fill={skin[1]} opacity=".5" />
      {children}
      <Hand pose={pose} x={to[0]} y={to[1]} rotate={(Math.atan2(dy, dx) * 180) / Math.PI + 90 + bend} scale={scale} mirror={mirror} skin={skin} />
    </g>
  );
}

/** A sleeve that ends round a bare arm, from the card's edge to the hem at `to`; `w` its width at the hem. */
export function Mouw({ from, to, w, cloth }: { from: Pt; to: Pt; w: number; cloth: [string, string] }) {
  const l = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
  const u: Pt = [(to[0] - from[0]) / l, (to[1] - from[1]) / l];
  const p = (d: number, o: number) => `${r1(to[0] + u[0] * d - u[1] * o)} ${r1(to[1] + u[1] * d + u[0] * o)}`;
  const h = w / 2;
  return (
    <g>
      <path d={`M${p(-l, h * 1.12)}L${p(0, h)}Q${p(w * 0.16, 0)} ${p(0, -h)}L${p(-l, -h * 1.12)}Z`} fill={cloth[0]} />
      <path d={`M${p(-w * 0.2, h * 1.02)}L${p(0, h)}Q${p(w * 0.16, 0)} ${p(0, -h)}L${p(-w * 0.2, -h * 1.02)}Q${p(-w * 0.04, 0)} ${p(-w * 0.2, h * 1.02)}Z`} fill={cloth[1]} />
      <path className="pic-fine" d={`M${p(-w * 0.9, h * 0.9)}Q${p(-w * 0.7, h * 0.3)} ${p(-w * 0.8, 0)}`} fill="none" stroke={cloth[1]} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}
