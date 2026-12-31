import type { JSX, ReactNode } from 'react';
import { CAST_SIZE } from './bustBody';
import { Film } from './film';
import { been, pose, stappen, zacht } from './gang';
import type { Pt } from './kit';
import { Pose, type PoseLimb, type PoseProps } from './poses';

/**
 * One moment of a posed figure: the hip and the feet where they are in the picture (a foot on the floor stays there
 * while the body moves; the knees follow), the arms from the hip as in `Pose`.
 */
export interface Stand { x: number; y: number; lean: number; tilt: number; near: Pt; far: Pt; nearFoot: number; farFoot: number; nearArm: PoseLimb; farArm: PoseLimb }

/** Both arms hanging beside the body, standing up straight. */
export const HANGT = { nearArm: [[13, -13], [12.4, -1]] as PoseLimb, farArm: [[-13, -13], [-12.4, -1]] as PoseLimb };

/**
 * A `Pose` that comes to the pose it is drawn in, along `momenten` (`[moment, what differs from the still pose]`).
 * With `loopt` it first walks up in that many steps, until the moment `deel`, into the first one.
 */
export function Doet({ ms = 2600, momenten, loopt = 0, deel = 0, erbij, children, ...stil }: Omit<PoseProps, 'children'> & {
  ms?: number; momenten: [number, Partial<Stand>][]; loopt?: number; deel?: number;
  /** What moves along beside the figure, in the picture's own coordinates: before (behind) it. */
  erbij?: (t: number, stand: Stand) => JSX.Element;
  /** What it holds, in the figure's own units: fixed, or from moment to moment. */
  children?: ReactNode | ((t: number) => ReactNode);
}) {
  const { x, y, s = 1, left, lean = 0, tilt = 0, nearFoot = 0, farFoot = 0 } = stil;
  const mee = typeof children === 'function' ? children : () => children;
  const k = left ? -s : s;
  const [near, far, nearArm, farArm] = [stil.near, stil.far, stil.nearArm, stil.farArm] as [Pt, Pt][];
  const heen = ([px, py]: Pt): Pt => [x + px * k, y + py * s];
  const rust: Stand = { x, y, lean, tilt, near: heen(near[1]), far: heen(far[1]), nearFoot, farFoot, nearArm: nearArm as PoseLimb, farArm: farArm as PoseLimb };
  const rij = [...momenten.map(([m, p]) => [m, { ...rust, ...p }]), [1, rust]] as never as [number, Record<string, number>][];
  return (
    <Film ms={ms} draw={(t) => {
      const p = pose(Math.max(t, deel), ...rij) as never as Stand;
      if (t >= 1) return <>{erbij?.(1, rust)}<Pose {...stil}>{mee(1)}</Pose></>;
      const terug = ([vx, vy]: Pt): Pt => [(vx - p.x) / k, (vy - p.y) / s];
      let [n, f] = [terug(p.near), terug(p.far)];
      if (t < deel) {
        const g = stappen(t / deel, loopt, [n, p.nearFoot], [f, p.farFoot]);
        p.x += g.x * k;
        [[n, p.nearFoot], [f, p.farFoot]] = [g.near, g.far];
      }
      const u = zacht(t, 0.55, 1);
      return (
        <>
          {erbij?.(t, p)}
          <Pose {...stil} x={p.x} y={p.y} lean={p.lean} tilt={p.tilt} near={been([2, 0], near, n, u)} far={been([-2, 0], far, f, u)} nearFoot={p.nearFoot} farFoot={p.farFoot} nearArm={p.nearArm} farArm={p.farArm}>{mee(t)}</Pose>
        </>
      );
    }} />
  );
}

CAST_SIZE.set(Doet, (p) => (p.s ?? 1) / 2);
