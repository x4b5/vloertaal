import { cloneElement, type ComponentProps, type JSX, type ReactElement, type ReactNode } from 'react';
import { Bust } from './bust';
import { CAST_SIZE, type Reach } from './bustBody';
import { Film } from './film';
import { pose, recht } from './gang';
import { r1, type Pt } from './kit';

/** Where the hand is at a moment: only what differs from the still picture. `zwenk` turns the forearm about the elbow. */
type Stand = { x: number; y: number; rotate: number; elbow?: Pt; tilt: number };
export type Moment = [number, Partial<Stand> & { zwenk?: number }];

/**
 * A `Bust` whose first reaching arm comes to where it is drawn, along `momenten`: the hand goes, the elbow and the upper
 * arm follow, and what it holds goes along in the hand. `bij` changes the arm itself from moment to moment (what lies in it).
 */
export function Reikt({ ms = 2400, momenten, bij, ...bust }: ComponentProps<typeof Bust> & { ms?: number; momenten: Moment[]; bij?: (t: number) => Partial<Reach> }) {
  const [arm, ...rest] = bust.reach!;
  const stil: Stand = { x: arm.x, y: arm.y, rotate: arm.rotate ?? 0, tilt: bust.tilt ?? 0, ...(arm.elbow && { elbow: arm.elbow }) };
  const stand = ({ zwenk, ...m }: Moment[1]): Stand => {
    const s = { ...stil, ...m };
    if (!zwenk) return s;
    const [ex, ey] = s.elbow ?? stil.elbow!;
    const h = (zwenk * Math.PI) / 180;
    const [dx, dy] = [s.x - ex, s.y - ey];
    return { ...s, x: ex + dx * Math.cos(h) - dy * Math.sin(h), y: ey + dx * Math.sin(h) + dy * Math.cos(h), rotate: s.rotate + zwenk };
  };
  const rij = [...momenten, [1, {}] as Moment].map(([t, m]) => [t, stand(m)]) as never as [number, Record<string, number>][];
  return (
    <Film ms={ms} draw={(t) => {
      if (t >= 1) return <Bust {...bust} />;
      const { tilt, ...p } = pose(t, ...rij) as never as Stand;
      const mee = (c: ReactNode) => c && <g transform={`translate(${r1(p.x)} ${r1(p.y)}) rotate(${r1(p.rotate - stil.rotate)}) translate(${-arm.x} ${-arm.y})`}>{c}</g>;
      const nu = { ...arm, ...bij?.(t) };
      return <Bust {...bust} tilt={tilt} reach={[{ ...nu, ...p, hold: mee(nu.hold), over: mee(nu.over) }, ...rest]} />;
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
