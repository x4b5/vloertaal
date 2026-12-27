import type { JSX, ReactNode } from 'react';
import type { CharacterId } from '../../components/Characters';
import { Bust } from '../bust';
import { Film } from '../film';
import { gewricht } from '../gang';
import { Move, Ground, BUST_SLEEVE, PAL, SKIN, r1, type Pt } from '../kit';
import { Arrow } from '../kitMeer';
import { Kruin } from '../echt/groen';
import { Pose, type PoseLimb } from '../poses';
import { bouwVan, schouders } from '../leven/lijf';
import { toward } from '../licht';
import { snijplank, mes } from '../echt/snijden';
import { kruiden } from '../echt/handdingen';
import { wandelpad } from '../echt/figspul2';
import handen from './handen.json';
import clips from './clips.json';

type H = keyof typeof handen;
const G = Math.PI / 180;
const draai = ([x, y]: Pt, h: number): Pt => [x * Math.cos(h * G) - y * Math.sin(h * G), x * Math.sin(h * G) + y * Math.cos(h * G)];
/** A hand traced from the posed 3D hand: wrist at 0, fingers up. */
export function HandEcht({ v, x, y, rotate, scale, skin, onder }: { v: H; x: number; y: number; rotate: number; scale: number; skin: [string, string]; onder?: ReactNode }) {
  const h = handen[v];
  const [s, d] = skin;
  return (
    <g className="echt" transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(rotate)}) scale(${scale})`}>
      {onder}
      <path d={h.vorm} fill={s} />
      <path d={h.licht} fill={toward(s, [255, 246, 230], 0.3)} />
      <path d={h.sch1} fill={d} opacity=".6" />
      <path d={h.sch2} fill={toward(d, [60, 20, 10], 0.3)} opacity=".55" />
      <path d={h.nagel} fill={toward(s, [255, 236, 226], 0.5)} />
      <path d={h.lijn} fill={toward(d, [50, 16, 8], 0.5)} opacity=".7" />
    </g>
  );
}
/** The end of the sleeve over the wrist. */
const Boord = ({ x, y, hoek, w, kleur }: { x: number; y: number; hoek: number; w: number; kleur: [string, string] }) => (
  <g transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(hoek)})`}>
    <path d={`M${-w} -1Q0 2.4 ${w} -1L${w * 1.03} 9H${-w * 1.03}Z`} fill={kleur[0]} />
    <path d={`M${-w} -1Q0 2.4 ${w} -1L${w} 2Q0 5.6 ${-w} 2Z`} fill={kleur[1]} />
  </g>
);
/** The row at moment t (0..1) of a clip, evenly; the last bit slows down. */
function rij(clip: number[][], t: number): number[] {
  const u = t < 0.8 ? t * 1.111 : 0.8889 + (1 - (1 - (t - 0.8) / 0.2) ** 2) * 0.1111;
  const f = Math.min(1, Math.max(0, u)) * (clip.length - 1);
  const i = Math.min(clip.length - 2, Math.floor(f));
  return clip[i].map((v, j) => v + (clip[i + 1][j] - v) * (f - i));
}

/** A bust whose arm follows a person who was filmed: `k` picture units for one of the clip's, `eind` where the wrist ends. */
function Gemeten({ clip, van = 0, tot = clip.length, traag = 1, k, eind, grip, rot, draaiMee = 0.5, begin = 0, hoofd = 0.5, lijf = 1, ding, voor, vast, ...b }: {
  clip: number[][]; van?: number; tot?: number; traag?: number; k: number; eind: Pt; grip: H; rot: number; draaiMee?: number; begin?: number; hoofd?: number; lijf?: number; vast?: boolean; ding: ReactNode; voor?: ReactNode;
  who: CharacterId; x: number; y: number; scale: number; expr?: 'pleased' | 'neutral'; gaze?: [number, number];
}) {
  const c = clip.slice(van, tot);
  const e = c[c.length - 1];
  const breed = b.who === 'amina' || b.who === 'jada' ? 0.92 : 1;
  const S: Pt = [b.x + 33.6 * b.scale * breed, b.y - 30 * b.scale];
  const fout: Pt = [eind[0] - S[0] - e[2] * k, eind[1] - S[1] - e[3] * k];
  const hs = 0.84 * b.scale;
  return (
    <Film ms={((c.length - 1) / 30) * 1000 * traag} draw={(t) => {
      const p = rij(c, t);
      const u = vast ? 1 : t * t * (3 - 2 * t);
      if (vast) for (const i of [0, 1, 2, 3]) p[i] = e[i] + (p[i] - e[i]) * 0.5;
      const el: Pt = [S[0] + p[0] * k + fout[0] * 0.5 * u, S[1] + p[1] * k + fout[1] * 0.5 * u];
      const w: Pt = [S[0] + p[2] * k + fout[0] * u, S[1] + p[3] * k + fout[1] * u];
      const fa = Math.atan2(w[1] - el[1], w[0] - el[0]) / G;
      const r = rot + draaiMee * Math.max(-60, Math.min(60, p[6] - e[6])) + begin * (1 - u);
      const pols = draai([0, 3 * hs], r);
      return (
        <g transform={`rotate(${r1((p[4] - e[4]) * lijf)} ${b.x} ${b.y})`}>
          <Bust {...b} tilt={r1((p[5] - e[5]) * hoofd - (p[4] - e[4]) * lijf * 0.5)} reach={[{
            side: 'r', x: w[0], y: w[1], elbow: el, rotate: fa + 90, scale: hs,
            ownHand: (
              <>
                <HandEcht v={grip} x={w[0]} y={w[1]} rotate={r} scale={hs} skin={SKIN[b.who]} onder={ding} />
                <Boord x={w[0] + pols[0]} y={w[1] + pols[1]} hoek={fa + 90 + (r - fa - 90) * 0.35} w={8.6 * hs} kleur={BUST_SLEEVE[b.who]} />
                {voor}
              </>
            ),
          }]} />
        </g>
      );
    }} />
  );
}

const fles = () => {
  const [x, y, h] = handen.fles.ding!;
  return (
    <g transform={`translate(${x} ${y}) rotate(${h})`}>
      <defs><linearGradient id="pf-fles" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9f0fb" /><stop offset=".3" stopColor="#a6d8f2" /><stop offset=".75" stopColor="#5fb0dc" /><stop offset="1" stopColor="#3f8fc0" /></linearGradient></defs>
      <path d="M-26 -4.4C-20 -4.6 -17 -9.3 -9 -9.3H24Q28 -9.3 28 -5.6V5.6Q28 9.3 24 9.3H-9C-17 9.3 -20 4.6 -26 4.4Z" fill="url(#pf-fles)" />
      <path d="M-2 -9.3H14V9.3H-2Z" fill="#f3f8fb" opacity=".85" /><path d="M-2 -2.6H14V3H-2Z" fill="#2f86c2" />
      <path d="M-33 -4.6H-26V4.6H-33Z" fill="#e9eef1" /><path d="M-26.4 -5H-25V5H-26.4Z" fill="#b9c6ce" />
      <path d="M-12 -6.6H24" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity=".8" />
    </g>
  );
};
const kam = () => {
  const [x, y, h] = handen.kam.ding!;
  // The comb goes out past the thumb; its teeth to the hair
  return (
    <g transform={`translate(${x} ${y}) rotate(${h - 180}) scale(1 1)`}>
      <path d="M-24 -2.4Q-26 0 -24 2.4H20L62 3.4Q65 0 62 -3.6H20Z" fill={PAL.orange} />
      <path d="M-24 .8H20L62 1.4Q64 2.4 62 3.4L20 2.4H-24Z" fill={PAL.orangeShade} />
      <path d={Array.from({ length: 13 }, (_, i) => `M${24 + i * 3} -3V-13`).join('')} stroke={PAL.orange} strokeWidth="1.5" strokeLinecap="round" />
    </g>
  );
};

const HAK = clips.hakken;
const laag = Math.max(...HAK.map((r) => r[3]));
const mesHand = (() => {
  const s = 1;
  const [x, y] = handen.mes.ding!;
  const rot = 218;
  const m = draai([x * s, y * s], rot);
  return { s, rot, x: 97 - m[0], y: 55.4 - m[1] };
})();
/** The knife rocks on its point as the measured hand goes up and down; the forearm turns about an elbow off the card. */
const hak = (t: number) => {
  const p = rij(HAK, Math.min(t, 0.9));
  const eindig = Math.max(0, (t - 0.86) / 0.14);
  const op = eindig * 0.55 + (1 - eindig) * Math.max(0, laag - p[3]);
  const h = -7 - op * 19;
  const w = draai([mesHand.x - 8, mesHand.y - 74], h);
  const pols: Pt = [15 + w[0], 84 + w[1]];
  const r = mesHand.rot + h;
  const el: Pt = [pols[0] + 26, pols[1] - 62 + op * 4];
  const fa = Math.atan2(pols[1] - el[1], pols[0] - el[0]) / G;
  const eind = draai([0, 7], r);
  const P: Pt = [pols[0] + eind[0], pols[1] + eind[1]];
  const n = draai([1, 0], fa + 90);
  return (
    <>
      <g transform={`translate(15 84) rotate(${r1(h)}) translate(-8 -74)`}>{mes()}</g>
      <path d={`M${r1(P[0] - n[0] * 10.6)} ${r1(P[1] - n[1] * 10.6)}L${r1(el[0] - n[0] * 14)} ${r1(el[1] - n[1] * 14)}L${r1(el[0] + n[0] * 14)} ${r1(el[1] + n[1] * 14)}L${r1(P[0] + n[0] * 10.6)} ${r1(P[1] + n[1] * 10.6)}Z`} fill={PAL.paper} />
      <HandEcht v="mes" x={pols[0]} y={pols[1]} rotate={r} scale={mesHand.s} skin={SKIN.henk} />
      <Boord x={P[0]} y={P[1]} hoek={fa + 90} w={10.4} kleur={[PAL.paper, PAL.paperShade]} />
    </>
  );
};

/** A whole figure whose every joint follows a person who was filmed. */
function Lijf({ clip, who, x, y, s, traag = 1, hand, handRot, voet = 24, hiel = 1, voren = true, thighFront, tussen, expr }: { clip: number[][]; who: CharacterId; x: number; y: number; s: number; traag?: number; hand: H; handRot: (fa: number, t: number) => number; voet?: number; hiel?: number; voren?: boolean; thighFront?: boolean; tussen?: (near: Pt, far: Pt, t: number, y: number) => ReactNode; expr?: 'pleased' | 'neutral' }) {
  return (
    <Film ms={((clip.length - 1) / 30) * 1000 * traag} draw={(t) => {
      const p = rij(clip, t);
      const diep = voren ? Math.max(0, Math.min(1, p[1] / 21)) : 0;
      const lean = p[20] + (voren ? 27 * diep : 9);
      const op = voren ? p[1] * 0.18 : 0;
      const [nx, fx, ty] = schouders(who, voren);
      const top = ty + 45;
      const mee = (v: number, sx: number) => (voren ? v : sx > 0 ? Math.max(v, v * 0.2) + 0.11 : Math.min(v, v * 0.2) - 0.11);
      const arm = (i: number, sx: number): PoseLimb => {
        const S = draai([sx, top], lean);
        return [[S[0] + mee(p[i], sx) * 26, S[1] + p[i + 1] * 26], [S[0] + mee(p[i + 2], sx) * 26, S[1] + (voren ? p[i + 3] : 0.5 + p[i + 3] * 0.48) * 26]];
      };
      const [na, fa] = [arm(10, nx), arm(14, fx)];
      if (voren) { const u = diep * diep; na[1] = [na[1][0] + (21 - na[1][0]) * u * 0.8, na[1][1] + (101 - (y + (p[1] - op) * s) - na[1][1]) * u]; na[0] = [(na[1][0] + draai([nx, top], lean)[0]) / 2 - 4, (na[1][1] + draai([nx, top], lean)[1]) / 2 + 2]; }
      if (voren) fa[1] = [na[1][0] + 9, na[1][1] + 0.4];
      const X = x + p[0] * s;
      const Y = y + (p[1] - op) * s;
      const been = (heup: Pt, v: Pt, k: Pt): PoseLimb => (voren ? [gewricht(heup, v, 21.4, 20.6), v] : [k, v]);
      const h = Math.atan2(na[1][1] - na[0][1], na[1][0] - na[0][0]) / G;
      return (
        <>
          <Pose who={who} x={X} y={Y} s={s} lean={lean} tilt={r1((p[21] - lean) * 0.4)} expr={expr} thighFront={thighFront} hand={false}
            near={been([2, 0], [2 + p[4], p[5] + op], [2 + p[2], p[3]])} far={been([-2, 0], [-2 + p[8], p[9] + op], [-2 + p[6], p[7]])} nearArm={na} farArm={fa} nearFoot={(p[18] - voet) * hiel} farFoot={(p[19] - voet) * hiel}>
            {tussen?.(na[1], fa[1], t, Y)}
          </Pose>
          <HandEcht v={hand} x={X + na[1][0] * s} y={Y + na[1][1] * s} rotate={handRot(h, t)} scale={(voren ? 0.235 : 0.21) * s * bouwVan(who).arm} skin={SKIN[who]} />
        </>
      );
    }} />
  );
}

export default {
  'w.drinken': () => <Gemeten clip={clips.drinken} traag={1.35} k={7} eind={[92.6, 67.4]} grip="fles" rot={-42} draaiMee={0.55} begin={26} hoofd={0.35} lijf={0.3} ding={fles()} who="amina" x={49.9} y={120} scale={0.84} />,
  'w.kammen': () => <Gemeten clip={clips.kammen} van={2} tot={40} traag={1.7} k={8} eind={[93, 75]} grip="kam" rot={-86} draaiMee={0.3} hoofd={0.45} vast ding={kam()} who="henk" x={50} y={148} scale={0.95} expr="pleased" />,
  'w.hakken': () => <g strokeLinejoin="round">{snijplank()}{kruiden()}<Film ms={3000} draw={hak} /></g>,
  'w.tillen': () => (
    <g>
      <Ground cx={52} cy={106} rx={36} ry={3.6} />
      <Lijf clip={clips.tillen} who="bram" x={38} y={71} s={1} traag={2.3} hiel={0.35} hand="draag" handRot={(h) => 90 + (h - 40) * 0.25} thighFront expr="neutral"
        tussen={(n, f, _t, y) => { const by = Math.min(n[1] - 1.2, 102 - y); return <g transform={`translate(${r1((n[0] + f[0]) / 2 + 13)} ${r1(by)})`}><rect x="-14" y="-26" width="28" height="26" rx="1" fill={PAL.card} /><rect x="7" y="-26" width="7" height="26" fill={PAL.cardShade} /><rect x="-5" y="-26" width="6" height="9" fill={PAL.tape} /></g>; }} />
      <Move kind="from" dy={22} once><Arrow from={[108, 74]} to={[108, 36]} color={PAL.sky} width={6.4} head={10} /></Move>
    </g>
  ),
  'w.wandelen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {wandelpad()}
      <g transform="translate(-27 -19) scale(1.24)"><path d="M94 86V64" stroke={PAL.brown} strokeWidth="6" /><Kruin bollen={[[86, 52, 12], [102, 52, 12], [94, 41, 13], [94, 57, 11]]} /></g>
      <Lijf clip={clips.wandelen} who="henk" x={40} y={66.6} s={0.8} traag={1.25} hand="rust" voren={false} handRot={(h) => h + 90} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
