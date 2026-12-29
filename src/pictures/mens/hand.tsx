import type { ReactNode } from 'react';
import { PAL, r1, type Pt } from '../kit';
import { toward } from '../licht';
import handen from './handen.json';

/*
 * Hands that hold as real hands do (Xavier, 27 December 2026: "handen die niet juist grijpen"). A 3D model of a hand
 * (generic-hand, MIT: THIRD_PARTY_NOTICES.md) closed its fingers round the thing until they touched it, and that was
 * traced: the shape, the light, the shades, the nails and the lines. Units: the wrist at 0, the fingers up, 274 to the
 * metre. `ding` is where the held thing goes through the hand: a point of its axis and the turn of that axis.
 */
export type Greep = keyof typeof handen;

export const GRAAD = Math.PI / 180;
export const draai = ([x, y]: Pt, h: number): Pt => [x * Math.cos(h * GRAAD) - y * Math.sin(h * GRAAD), x * Math.sin(h * GRAAD) + y * Math.cos(h * GRAAD)];

/** The held thing's place in a hand: [x, y, turn]. */
export const inHand = (v: Greep): [number, number, number] => (handen[v] as { ding?: number[] }).ding as [number, number, number];

/** Where the wrist is and how the hand is turned, to hold a thing at `op` whose axis has angle `as`; `spiegel`: the other hand. */
export function omDing(v: Greep, op: Pt, as: number, scale: number, spiegel = false): { x: number; y: number; rotate: number } {
  const [x, y, h] = inHand(v);
  const rotate = spiegel ? as + h : as - h;
  const [dx, dy] = draai([x * (spiegel ? -scale : scale), y * scale], rotate);
  return { x: op[0] - dx, y: op[1] - dy, rotate };
}

/** A hand in grip `v`, its wrist at (`x`, `y`); `onder` is what it holds, in the hand's own units, under the fingers. */
export function HandEcht({ v, x, y, rotate, scale, spiegel, skin, onder }: { v: Greep; x: number; y: number; rotate: number; scale: number; spiegel?: boolean; skin: [string, string]; onder?: ReactNode }) {
  const h = handen[v];
  const [s, d] = skin;
  return (
    <g className="echt" transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(rotate)}) scale(${spiegel ? `-${scale.toFixed(3)} ` : ''}${scale.toFixed(3)})`}>
      {onder}
      <path d={h.vorm} fill={s} />
      <path d={h.licht} fill={toward(s, [255, 246, 230], 0.3)} />
      <path d={h.sch1} fill={d} opacity=".6" />
      <path d={h.sch2} fill={toward(d, [60, 20, 10], 0.3)} opacity=".55" />
      {h.nagel && <path d={h.nagel} fill={toward(s, [255, 236, 226], 0.5)} />}
      <path d={h.lijn} fill={toward(d, [50, 16, 8], 0.5)} opacity=".7" />
    </g>
  );
}

/** The end of the sleeve over the wrist. */
export const Boord = ({ x, y, hoek, w, kleur, k = 1 }: { x: number; y: number; hoek: number; w: number; kleur: [string, string]; k?: number }) => (
  <g transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(hoek)})`}>
    <path d={`M${r1(-w)} ${r1(-k)}Q0 ${r1(2.4 * k)} ${r1(w)} ${r1(-k)}L${r1(w * 1.03)} ${r1(9 * k)}H${r1(-w * 1.03)}Z`} fill={kleur[0]} />
    <path d={`M${r1(-w)} ${r1(-k)}Q0 ${r1(2.4 * k)} ${r1(w)} ${r1(-k)}L${r1(w)} ${r1(2 * k)}Q0 ${r1(5.6 * k)} ${r1(-w)} ${r1(2 * k)}Z`} fill={kleur[1]} />
  </g>
);

/** A hand with the forearm it is on, for a close-up: the wrist at (`x`, `y`), the elbow at `el` (off the card). */
export function Onderarm({ v, x, y, rotate, scale, spiegel, el, skin, onder, vrij, kleur = [PAL.paper, PAL.paperShade] }: { v: Greep; x: number; y: number; rotate: number; scale: number; spiegel?: boolean; onder?: ReactNode; vrij?: boolean; el: Pt; skin: [string, string]; kleur?: [string, string] }) {
  // The cuff comes up over the end of the wrist: no skin-coloured stump, no gap between hand and sleeve.
  const [ex, ey] = draai([0, 3.6 * scale], rotate);
  const P: Pt = [x + ex, y + ey];
  // The cuff lies in line with the hand and the sleeve bends a little further on, so the hand never sits askew on its arm.
  const as = draai([0, 1], rotate);
  const J: Pt = vrij ? P : [P[0] + as[0] * 13 * scale, P[1] + as[1] * 13 * scale];
  // A wrist bends only so far: an elbow that asks for more is turned back towards the line of the hand.
  const wil = Math.atan2(J[1] - el[1], J[0] - el[0]) / GRAAD;
  const knik = ((wil + 90 - rotate) % 360 + 540) % 360 - 180;
  const h = vrij ? wil : wil - knik + Math.max(-32, Math.min(32, knik));
  const ver = Math.hypot(J[0] - el[0], J[1] - el[1]);
  el = [J[0] - Math.cos(h * GRAAD) * ver, J[1] - Math.sin(h * GRAAD) * ver];
  const n = draai([1, 0], h + 90);
  const m = vrij ? n : draai([1, 0], rotate);
  const punt = (p: Pt, w: number, q: Pt = n) => `${r1(p[0] + q[0] * w * scale)} ${r1(p[1] + q[1] * w * scale)}`;
  return (
    <>
      {/* The bend, under the sleeve: on top of it the pencil (../potlood.ts) shows it as a ball */}
      <circle cx={r1(J[0])} cy={r1(J[1])} r={r1(11.2 * scale)} fill={kleur[0]} />
      <path d={`M${punt(P, -10.6, m)}L${punt(J, -11.2, m)}L${punt(J, 11.2, m)}L${punt(P, 10.6, m)}ZM${punt(J, -11.2)}L${punt(el, -15)}L${punt(el, 15)}L${punt(J, 11.2)}Z`} fill={kleur[0]} />
      <HandEcht v={v} x={x} y={y} rotate={rotate} scale={scale} spiegel={spiegel} skin={skin} onder={onder} />
      <Boord x={P[0]} y={P[1]} hoek={vrij ? h + 90 : rotate} w={10.8 * scale} k={Math.max(1, scale)} kleur={kleur} />
    </>
  );
}
