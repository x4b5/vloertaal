import { cloneElement, type ComponentProps, type JSX, type ReactElement, type ReactNode } from 'react';
import { Bust } from './bust';
import { breedte, CAST_SIZE, FIT_HAND, type Reach } from './bustBody';
import { Film } from './film';
import { pose, recht, veren } from './gang';
import { r1, type Pt } from './kit';

/**
 * Where the hand is at a moment: only what differs from the still picture. `zwenk` turns the forearm about the elbow;
 * `lijf` leans the body over (in degrees; if not given it goes along with the upper arm), `zak` lowers it.
 */
type Stand = { x: number; y: number; rotate: number; elbow: Pt; tilt: number; lijf?: number; zak: number };
export type Moment = [number, Partial<Stand> & { zwenk?: number }];

const graad = Math.PI / 180;
const draai = ([x, y]: Pt, h: number, [cx, cy]: Pt): Pt => {
  const [c, s] = [Math.cos(h * graad), Math.sin(h * graad)];
  return [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c];
};
/** From `a` to `b`: the angle in degrees (nearest to `bij`) and the length. */
const stok = (a: Pt, b: Pt, bij: number): [number, number] => {
  const h = Math.atan2(b[1] - a[1], b[0] - a[0]) / graad;
  return [h + 360 * Math.round((bij - h) / 360), Math.hypot(b[0] - a[0], b[1] - a[1])];
};
const eind = ([x, y]: Pt, h: number, l: number): Pt => [x + Math.cos(h * graad) * l, y + Math.sin(h * graad) * l];

/**
 * A `Bust` whose first reaching arm comes to where it is drawn, along `momenten`. It moves as an arm does: turning in the
 * shoulder and the elbow, the upper arm first, then the forearm, the hand last and swinging on a little, while the body
 * and the head go along. What it holds goes along in the hand. `bij` changes the arm itself from moment to moment.
 */
export function Reikt({ ms = 2400, momenten, bij, ...bust }: ComponentProps<typeof Bust> & { ms?: number; momenten: Moment[]; bij?: (t: number) => Partial<Reach> }) {
  const { who, x = 60, y = 110, scale: k = 0.7, reach } = bust;
  const [arm, ...rest] = reach!;
  const hand = arm.rotate ?? 0;
  const terug = (arm.fore ?? 28) - (arm.hold || arm.over ? 26 : 8) * Math.max(0, (arm.scale ?? 0.8) - FIT_HAND * k);
  const stil: Stand = { x: arm.x, y: arm.y, rotate: hand, elbow: arm.elbow ?? eind([arm.x, arm.y], hand + 90, terug), tilt: bust.tilt ?? 0, zak: 0 };
  const voet: Pt = [x, y];
  const S: Pt = [x + (arm.side === 'l' ? -33.6 : 33.6) * k * breedte(who), y - 30 * k];
  const [stilOp] = stok(S, stil.elbow, 0);
  const [stilOnder] = stok(stil.elbow, [stil.x, stil.y], 0);
  /** The joints of a moment, seen from the body: upper arm, forearm (angle, length), hand, body, dip, head. */
  const gewrichten = ({ zwenk = 0, ...m }: Moment[1]): number[] => {
    const s = { ...stil, ...m };
    const w = draai([s.x, s.y], zwenk, s.elbow);
    const kant = arm.side === 'l' ? -1 : 1;
    const op = stok(S, s.elbow, stilOp)[0] - stilOp;
    const lijf = m.lijf ?? kant * Math.max(-2.6, Math.min(2.6, kant * op * 0.035));
    const in_ = (p: Pt): Pt => draai([p[0], p[1] - s.zak], -lijf, voet);
    const [e, h] = [in_(s.elbow), in_(w)];
    return [...stok(S, e, stilOp), ...stok(e, h, stilOnder), s.rotate + zwenk - lijf, lijf, s.zak, s.tilt];
  };
  const rij = [...momenten, [1, {}] as Moment].map(([t, m]) => [t * 0.84, { g: gewrichten(m) }] as [number, { g: number[] }]);
  let volg: ((t: number) => number[]) | undefined;
  return (
    <Film ms={ms} draw={(t) => {
      if (t >= 1) return <Bust {...bust} />;
      volg ??= veren((u) => pose(Math.min(u, 0.84), ...rij).g, ms, [4.2, 4.2, 3, 4.2, 2.3, 3, 3, 2], [0.8, 1, 0.66, 1, 0.5, 0.7, 0.7, 0.75]);
      const [op, opLang, onder, onderLang, rotate, lijf, zak, tilt] = volg(t);
      const elbow = eind(S, op, opLang);
      const w = eind(elbow, onder, onderLang);
      const mee = (c: ReactNode) => c && <g transform={`translate(${r1(w[0])} ${r1(w[1])}) rotate(${r1(rotate - hand)}) translate(${-arm.x} ${-arm.y})`}>{c}</g>;
      const nu = { ...arm, ...bij?.(t) };
      return (
        <g transform={`translate(0 ${r1(zak)}) rotate(${r1(lijf)} ${x} ${y})`}>
          <Bust {...bust} tilt={r1(tilt)} reach={[{ ...nu, x: w[0], y: w[1], elbow, rotate, hold: mee(nu.hold), over: mee(nu.over) }, ...rest]} />
        </g>
      );
    }} />
  );
}
CAST_SIZE.set(Reikt, CAST_SIZE.get(Bust)!);

/**
 * Writing: the line `d` comes out of the pen, which goes along with it (`pen`, drawn with its point at the end of the line).
 */
export function Schrijft({ d, ms = 2600, lijn, pen }: { d: string; ms?: number; lijn: ReactElement<{ d?: string; strokeDasharray?: string }>; pen: JSX.Element }) {
  let pad: SVGPathElement | undefined;
  return (
    <Film ms={ms} draw={(t) => {
      if (t >= 1) return <>{cloneElement(lijn, { d })}{pen}</>;
      if (!pad) { pad = document.createElementNS('http://www.w3.org/2000/svg', 'path'); pad.setAttribute('d', d); }
      const lang = pad.getTotalLength();
      const ver = lang * recht(t, 0.04, 0.94);
      const [p, eind] = [pad.getPointAtLength(ver), pad.getPointAtLength(lang)];
      return <>{ver > 0 && cloneElement(lijn, { d, strokeDasharray: `${r1(ver)} ${Math.ceil(lang)}` })}<g transform={`translate(${r1(p.x - eind.x)} ${r1(p.y - eind.y)})`}>{pen}</g></>;
    }} />
  );
}
