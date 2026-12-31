import type { ReactNode } from 'react';
import type { CharacterId } from '../../components/Characters';
import { Bust } from '../bust';
import { CAST_SIZE } from '../bustBody';
import { Film } from '../film';
import { gewricht } from '../gang';
import { BUST_SLEEVE, SKIN, r1, type Pt } from '../kit';
import { bouwVan, schouders } from '../leven/lijf';
import { Pose, type PoseLimb } from '../poses';
import { Boord, GRAAD, HandEcht, draai, inHand, type Greep } from './hand';

/*
 * People who move as people do (Xavier, 27 December 2026: "A: afkijken van echte mensen"). The rows of ./clips.json were
 * measured on people who really did it (the motion capture database of Carnegie Mellon University: THIRD_PARTY_NOTICES.md),
 * 15 a second. A film goes through the rows and ends at the last one: that is the still picture.
 */
export type Clip = number[][];
const BEELDEN = 15;

/** Between the rows of a clip, smoothly through every row (Catmull and Rom). */
export function tussen(clip: Clip, u: number): number[] {
  const f = Math.min(1, Math.max(0, u)) * (clip.length - 1);
  const i = Math.min(clip.length - 2, Math.floor(f));
  const s = f - i;
  const [a, b, c, d] = [clip[Math.max(0, i - 1)], clip[i], clip[i + 1], clip[Math.min(clip.length - 1, i + 2)]];
  return b.map((v, j) => v + 0.5 * s * (c[j] - a[j] + s * (2 * a[j] - 5 * v + 4 * c[j] - d[j] + s * (3 * (v - c[j]) + d[j] - a[j]))));
}
/** Moment `t` of a clip: evenly, the last bit slows down. */
const rij = (clip: Clip, t: number): number[] => tussen(clip, t < 0.8 ? t / 0.9 : 1 - (5 * (1 - t) ** 2) / 1.8);
const duur = (clip: Clip, traag: number): number => Math.round(((clip.length - 1) / BEELDEN) * 1000 * traag);

/**
 * A bust whose arm follows a person who was filmed: `k` picture units for one of the clip's, the wrist ends at `eind`.
 * `rot` is the turn of the hand there; before it, it turns along by `draaiMee` and starts `begin` further. `rustig`: half as wide.
 */
export function Gemeten({ clip, van = 0, tot = clip.length, traag = 1, k, eind, grip, rot, draaiMee = 0.5, begin = 0, hoofd = 0.5, lijf = 1, ding, rustig, ...b }: {
  clip: Clip; van?: number; tot?: number; traag?: number; k: number; eind: Pt; grip: Greep; rot: number; draaiMee?: number; begin?: number; hoofd?: number; lijf?: number; rustig?: boolean; ding?: ReactNode;
  who: CharacterId; x: number; y: number; scale: number; look?: 'l'; talk?: boolean; expr?: 'pleased' | 'neutral'; gaze?: [number, number];
}) {
  const c = clip.slice(van, tot);
  const e = c[c.length - 1];
  const S: Pt = [b.x + 33.6 * b.scale * (b.who === 'amina' || b.who === 'jada' ? 0.92 : 1), b.y - 30 * b.scale];
  const fout: Pt = [eind[0] - S[0] - e[2] * k, eind[1] - S[1] - e[3] * k];
  const hs = 0.84 * b.scale;
  return (
    <Film ms={duur(c, traag)} draw={(t) => {
      const p = rij(c, t);
      const u = rustig ? 1 : t * t * (3 - 2 * t);
      if (rustig) for (const i of [0, 1, 2, 3]) p[i] = e[i] + (p[i] - e[i]) * 0.5;
      const el: Pt = [S[0] + p[0] * k + fout[0] * 0.5 * u, S[1] + p[1] * k + fout[1] * 0.5 * u];
      const w: Pt = [S[0] + p[2] * k + fout[0] * u, S[1] + p[3] * k + fout[1] * u];
      const fa = Math.atan2(w[1] - el[1], w[0] - el[0]) / GRAAD;
      const r = rot + draaiMee * Math.max(-60, Math.min(60, p[6] - e[6])) + begin * (1 - u);
      const pols = draai([0, 3 * hs], r);
      return (
        <g transform={`rotate(${r1((p[4] - e[4]) * lijf)} ${b.x} ${b.y})`}>
          <Bust {...b} tilt={r1((p[5] - e[5]) * hoofd - (p[4] - e[4]) * lijf * 0.5)} reach={[{
            side: 'r', x: w[0], y: w[1], elbow: el, rotate: fa + 90, scale: hs,
            ownHand: (
              <>
                <HandEcht v={grip} x={w[0]} y={w[1]} rotate={r} scale={hs} skin={SKIN[b.who]} onder={ding} />
                {b.who !== 'jada' && <Boord x={w[0] + pols[0]} y={w[1] + pols[1]} hoek={fa + 90 + (r - fa - 90) * 0.35} w={8.6 * hs} kleur={BUST_SLEEVE[b.who]} />}
              </>
            ),
          }]} />
        </g>
      );
    }} />
  );
}
CAST_SIZE.set(Gemeten, CAST_SIZE.get(Bust)!);

/**
 * A whole figure whose every joint follows a person who was filmed; `y` is the height of the hip at the end.
 * `stand`: 'zij' side-on, 'loop' as a walker is drawn, a little towards us, 'til' side-on with both hands under a box.
 */
export function Lijf({ clip, who, x, y, s, traag = 1, stand = 'zij', recht = 0, hand, handVer = hand, spiegel, spiegelVer, kant = [-1, -1], opzij, handRot, ver, samen, voet = 24, hiel = 1, thighFront, ding, voor, pak, expr }: {
  clip: Clip; who: CharacterId; x: number; y: number; s: number; traag?: number; stand?: 'zij' | 'loop' | 'til'; /** Added to the measured lean, in degrees. */ recht?: number;
  hand: Greep; /** The far hand's own grip: two hands of one person show two sides. */ handVer?: Greep; spiegel?: boolean; spiegelVer?: boolean; /** With `pak`: to which side each elbow bends. */ kant?: [1 | -1, 1 | -1]; /** The torso stays side-on, also with a hand behind the body. */ opzij?: boolean; handRot: (onderarm: number, near: Pt, far: Pt) => number; /** The far hand's turn, when it holds something too. */ ver?: (near: Pt, far: Pt) => number; /** The far hand's own place on that thing. */ samen?: (near: Pt, far: Pt) => Pt;
  /** Where a hand is on something that stands still, both in the units of the picture (`i` 1: the far hand). */ pak?: (hand: Pt, i: 0 | 1) => Pt;
  voet?: number; hiel?: number; thighFront?: boolean; expr?: 'pleased' | 'neutral';
  /** What it holds, in the figure's units (the hip at 0): `grond` is the floor there. */
  ding?: (near: Pt, far: Pt, grond: number, heup: Pt) => ReactNode; voor?: (near: Pt, far: Pt) => ReactNode;
}) {
  const til = stand === 'til';
  const zij = stand !== 'loop';
  const e = clip[clip.length - 1];
  const vloer = Math.max(e[5], e[9]) + 4.6;
  const [nx, fx, ty] = schouders(who, zij);
  const top = ty + 45;
  const mee = (v: number, sx: number) => (zij ? v : sx > 0 ? Math.max(v, v * 0.2) + 0.11 : Math.min(v, v * 0.2) - 0.11);
  const teken = (t: number) => {
    const p = rij(clip, t);
    const diep = til ? Math.max(0, Math.min(1, p[1] / 21)) : 0;
    const lean = p[20] + (til ? 27 * diep : zij ? recht : 9);
    const op = til ? p[1] * 0.18 : 0;
    const Y = y + (p[1] - op) * s;
    const X = x + p[0] * s;
    const arm = (i: number, sx: number): PoseLimb => {
      const S = draai([sx, top], lean);
      return [[S[0] + mee(p[i], sx) * 26, S[1] + p[i + 1] * 26], [S[0] + mee(p[i + 2], sx) * 26, S[1] + (zij ? p[i + 3] : 0.5 + p[i + 3] * 0.48) * 26]];
    };
    const [na, fa] = [arm(10, nx), arm(14, fx)];
    if (til) {
      // Down at the box the hands come to the floor beside it
      const u = diep * diep;
      const S = draai([nx, top], lean);
      na[1] = [na[1][0] + (21 - na[1][0]) * u * 0.8, na[1][1] + (101 - Y - na[1][1]) * u];
      na[0] = [(na[1][0] + S[0]) / 2 - 4, (na[1][1] + S[1]) / 2 + 2];
      fa[1] = [na[1][0] + 9, na[1][1] + 0.4];
    }
    if (pak) {
      for (const [i, a, sx] of [[0, na, nx], [1, fa, fx]] as const) {
        const q = pak([X + a[1][0] * s, Y + a[1][1] * s], i);
        a[1] = [(q[0] - X) / s, (q[1] - Y) / s];
        a[0] = gewricht(draai([sx, top], lean), a[1], 13.4, 13, kant[i]);
      }
    }
    if (samen) fa[1] = samen(na[1], fa[1]);
    const been = (heup: Pt, v: Pt, k: Pt): PoseLimb => (zij ? [gewricht(heup, v, 21.4, 20.6), v] : [k, v]);
    const h = Math.atan2(na[1][1] - na[0][1], na[1][0] - na[0][0]) / GRAAD;
    const hs = (zij ? 0.235 : 0.21) * bouwVan(who).arm;
    return (
      <>
        <Pose who={who} x={X} y={Y} s={s} lean={lean} tilt={r1((p[21] - lean) * 0.4)} expr={expr} thighFront={thighFront} hand={false} farHand={!ver}
          near={been([2, 0], [2 + p[4], p[5] + op], [2 + p[2], p[3]])} far={been([-2, 0], [-2 + p[8], p[9] + op], [-2 + p[6], p[7]])}
          nearArm={na} farArm={fa} side={opzij} nearFoot={(p[18] - voet) * hiel} farFoot={(p[19] - voet) * hiel}>
          {ding?.(na[1], fa[1], vloer - p[1], [X, Y])}
          {ver && <HandEcht v={handVer} x={fa[1][0]} y={fa[1][1]} rotate={ver(na[1], fa[1])} scale={hs} spiegel={spiegelVer} skin={SKIN[who]} />}
        </Pose>
        <g transform={`translate(${r1(X)} ${r1(Y)}) scale(${s})`}>
          <HandEcht v={hand} x={na[1][0]} y={na[1][1]} rotate={handRot(h, na[1], fa[1])} scale={hs} spiegel={spiegel} skin={SKIN[who]} />
          {voor?.(na[1], fa[1])}
        </g>
      </>
    );
  };
  return <Film ms={duur(clip, traag)} draw={teken} />;
}
CAST_SIZE.set(Lijf, CAST_SIZE.get(Pose)!);

/** A grip on a handle at the angle `h`: how the hand is turned and where its middle is from the wrist. */
export const opSteel = (v: Greep, h: number, hs: number, om: boolean): { rot: number; uit: Pt } => {
  const [p, q, r] = inHand(v);
  const rot = om ? h + r : h - r;
  return { rot, uit: draai([om ? -p * hs : p * hs, q * hs], rot) };
};

/**
 * The hand of a kit figure (`Figure`, `Loopt`) round a handle, in the figure's own units: the point `bij` of the
 * handle, which runs at the angle `h`, lies in the grip `v`. Gives the wrist, where the figure's arm ends without a
 * hand (`hand={false}`), and the hand itself, to draw after what it holds.
 */
export const pakt = (who: CharacterId, v: Greep, bij: Pt, h: number, om = false, k = 1): { pols: Pt; hand: ReactNode } => {
  const hs = 0.235 * bouwVan(who).arm * k;
  const g = opSteel(v, h, hs, om);
  const pols: Pt = [r1(bij[0] - g.uit[0]), r1(bij[1] - g.uit[1])];
  return { pols, hand: <HandEcht v={v} x={pols[0]} y={pols[1]} rotate={g.rot} scale={hs} spiegel={om} skin={SKIN[who]} /> };
};

/**
 * Somebody who works with a long handle (a broom, a scrubbing brush), seen from the side. The handle moves as it did
 * for a man who swept; the hands are put on it as one holds a broom, far apart. The arm on our side (the right one)
 * has the top of the handle beside the hip, its elbow up and back. The left arm comes from behind the body and hangs
 * nearly stretched down to the handle low in front. Both forearms run nearly along the handle, so both hands are
 * fists with the handle slanting through them. `ding` draws the tool from the point `p` in the low fist, at the
 * angle `h`, up by `op` to its end and down to the floor.
 */
export function Veegt({ clip, who, x, y, ding, steel = [42, 26, -19, 8], traag = 1.5, recht = 0, boven = ['rug', false, 180] }: {
  clip: Clip; who: CharacterId; x: number; y: number; ding: (p: Pt, h: number, grond: number, op: number) => ReactNode;
  /** The handle: its angle, how far apart the hands are on it, and where the top hand is from the measured wrist. */
  steel?: [number, number, number, number]; traag?: number; recht?: number;
  /** The top hand's own grip: which, mirrored or not, and turned on the handle (180: from the other side). It is the hand nearest to us: we see its back. */
  boven?: [Greep, boolean, number];
}) {
  const [H, U, LX, LY] = steel;
  const KANT: [1 | -1, 1 | -1] = [-1, -1];
  const hs = 0.235 * bouwVan(who).arm;
  const [hoog, laag] = [opSteel(boven[0], H + boven[2], hs, boven[1]), opSteel('vuist', H, hs, true)];
  let lijn: Pt = [0, 0];
  const op = (u: number, g: { uit: Pt }): Pt => { const d = draai([u, 0], H); return [lijn[0] + d[0] - g.uit[0], lijn[1] + d[1] - g.uit[1]]; };
  return (
    <Lijf clip={clip} who={who} x={x} y={y} s={1} traag={traag} recht={recht} hand={boven[0]} spiegel={boven[1]} handVer="vuist" spiegelVer kant={KANT} opzij expr="neutral"
      pak={(m, i) => { if (!i) lijn = [m[0] + LX, m[1] + LY]; return i ? op(U, laag) : op(0, hoog); }}
      handRot={() => hoog.rot} ver={() => laag.rot}
      ding={(_n, f, grond) => ding([f[0] + laag.uit[0], f[1] + laag.uit[1]], H, grond, U + 6)} />
  );
}
CAST_SIZE.set(Veegt, CAST_SIZE.get(Pose)!);
