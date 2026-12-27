import type { ReactNode } from 'react';
import type { HandPose, Pt } from './kit';

/**
 * The hand, drawn from life (the owner, 25 December 2026: "de handen moeten beter", "je ziet nog te veel dat het
 * opgebouwd is door standaardvormen"). A finger is one outline with its own form: a little thinner between
 * the joints, full at the joints and at the pad, never a bar with a round end. The palm has the ball of the
 * thumb and the heel of the hand. The boxes, the poses and the holding points are those of `Hand` in ./kit.
 */
const r1 = (v: number): number => Math.round(v * 10) / 10;

/** How wide a finger is along its length, against its width at the knuckle: [place, width]. */
const VORM: Pt[] = [[0, 1.06], [0.24, 1], [0.42, 1.01], [0.56, 0.92], [0.7, 0.91], [0.86, 0.8], [1, 0.68]];
const DUIM: Pt[] = [[0, 1.3], [0.3, 1.02], [0.55, 0.98], [0.68, 0.88], [0.86, 0.9], [1, 0.72]];

const punt = (q: Pt[], t: number): Pt => {
  const i = Math.min(q.length - 2, Math.floor(t * (q.length - 1)));
  const u = t * (q.length - 1) - i;
  const [a, b, c, d] = [q[i - 1] ?? q[i], q[i], q[i + 1], q[i + 2] ?? q[i + 1]];
  return [0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3)) as Pt;
};

/** The outline of a finger along its joints, to its tip. `van` and `tot` (-1 left, 1 right) take a strip of its width: its shade. */
export function vinger(q: Pt[], w: number, duim = false, van = -1, tot = 1, open = false): string {
  const vorm = duim ? DUIM : VORM;
  const lang = q.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - q[i][0], p[1] - q[i][1]), 0);
  const top = Math.min(0.45, (w * 0.6) / lang);
  const [een, twee]: [string[], string[]] = [[], []];
  for (const t of [0, 0.12, 0.24, 0.36, 0.48, 0.6, 0.72, 0.84, 0.93, 0.98, 1].map((v) => (v < 0.84 ? (v / 0.84) * (1 - top) : 1 - top + ((v - 0.84) / 0.16) * top))) {
    const [a, b, p] = [punt(q, Math.max(0, t - 0.04)), punt(q, Math.min(1, t + 0.04)), punt(q, t)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const i = Math.max(1, vorm.findIndex(([x]) => x >= t));
    const [[x0, w0], [x1, w1]] = [vorm[i - 1], vorm[i]];
    const u = (t - x0) / (x1 - x0);
    const h = ((w0 + (w1 - w0) * u * u * (3 - 2 * u)) * w * Math.sqrt(Math.max(0, 1 - Math.max(0, (t - 1 + top) / top) ** 2.2))) / 2;
    const n: Pt = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
    // A strip of shade starts as a point at the edge
    const uit = van === -1 && tot === 1 ? 0 : Math.max(0, 1 - t / 0.4);
    const [v0, v1] = van === -1 ? [van, tot + (van - tot) * uit] : [van + (tot - van) * uit, tot];
    een.push(`${r1(p[0] + n[0] * h * v1)} ${r1(p[1] + n[1] * h * v1)}`);
    twee.unshift(`${r1(p[0] + n[0] * h * v0)} ${r1(p[1] + n[1] * h * v0)}`);
  }
  const glad = (s: string[]) => s.slice(1, -1).map((p, i) => {
    const [x, y] = p.split(' ').map(Number);
    const [x2, y2] = s[i + 2].split(' ').map(Number);
    return `Q${p} ${r1((x + x2) / 2)} ${r1((y + y2) / 2)}`;
  }).join('') + `L${s[s.length - 1]}`;
  // A folded finger starts at its knuckle: round, as its tip
  const voet = van === -1 && tot === 1 ? `A${r1(w / 2)} ${r1(w * 0.44)} 0 0 0 ${een[0]}Z` : 'Z';
  if (open) return `M${een[0]}${glad(een)}L${twee[0]}${glad(twee)}`;
  return `M${een[0]}${glad(een)}L${twee[0]}${glad(twee)}${voet}`;
}

/** A shade deeper than the skin's own shade, for the lines between the fingers. */
export const diep = (hex: string): string => `#${[1, 3, 5].map((i, k) => Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.68 + [52, 14, 8][k] * 0.32).toString(16).padStart(2, '0')).join('')}`;

export interface Huid { s: string; sh: string; lijn: string; /** The shade is on the hand's right side. */ rechts?: boolean }
/** One finger: its form, the shade on its right side, and a nail (`nagel`: how far it is turned) or the creases of its joints. */
export function Vinger({ q, w, huid: { s, sh, lijn, rechts = true }, duim, nagel, plooi, knok }: { q: Pt[]; w: number; huid: Huid; duim?: boolean; nagel?: number; plooi?: boolean; /** Starts at a round knuckle in sight. */ knok?: boolean }) {
  const d = vinger(q, w, duim);
  const tip = q[q.length - 1];
  const vorige = q[q.length - 2];
  const l = Math.hypot(tip[0] - vorige[0], tip[1] - vorige[1]);
  const u: Pt = [(tip[0] - vorige[0]) / l, (tip[1] - vorige[1]) / l];
  const richting = (Math.atan2(u[1], u[0]) * 180) / Math.PI + 90;
  const k = w * 0.27;
  return (
    <>
      <path d={d} fill={s} />
      <path d={knok ? d : vinger(q, w, duim, -1, 1, true)} fill="none" stroke={lijn} strokeWidth=".55" strokeLinecap="round" opacity=".5" />
      {/* Round: the shade gets deeper toward its edge, the light lies on the other side */}
      {[0.05, 0.5].map((v) => <path key={v} d={rechts ? vinger(q, w, duim, v) : vinger(q, w, duim, -1, -v)} fill={sh} opacity=".3" />)}
      <path d={rechts ? vinger(q, w * 0.8, duim, -1, -0.45) : vinger(q, w * 0.8, duim, 0.45)} fill="#fff4e6" opacity=".2" />
      {plooi && q.slice(1, -1).map(([x, y], i) => {
        const [a, b] = [q[i], q[i + 2]];
        const m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        const n: Pt = [(-(b[1] - a[1]) / m) * w * 0.3, ((b[0] - a[0]) / m) * w * 0.3];
        return <path key={i} className="pic-fine" d={`M${r1(x - n[0])} ${r1(y - n[1])}Q${r1(x - u[0])} ${r1(y - u[1])} ${r1(x + n[0])} ${r1(y + n[1])}`} fill="none" stroke={lijn} strokeWidth=".6" strokeLinecap="round" opacity=".5" />;
      })}
      {nagel !== undefined && (
        <g className="pic-fine" transform={`translate(${r1(tip[0] - u[0] * w * 0.44 + nagel * w * 0.16 * -u[1])} ${r1(tip[1] - u[1] * w * 0.44 + nagel * w * 0.16 * u[0])}) rotate(${r1(richting)})`}>
          <path d={`M${r1(-k)} ${r1(k)}C${r1(-k * 1.1)} ${r1(-k * 0.8)} ${r1(-k * 0.6)} ${r1(-k * 1.3)} 0 ${r1(-k * 1.3)}C${r1(k * 0.6)} ${r1(-k * 1.3)} ${r1(k * 1.1)} ${r1(-k * 0.8)} ${r1(k)} ${r1(k)}Q0 ${r1(k * 1.7)} ${r1(-k)} ${r1(k)}Z`} fill="#ffe6da" fillOpacity=".62" stroke={lijn} strokeWidth=".4" strokeOpacity=".5" />
        </g>
      )}
    </>
  );
}

/** The middle part of a finger of the closed hand: flat at its knuckle, a little narrower to where it goes under. `van`: only the shade on its right. */
const kootje = (x: number, y: number, w: number, tot: number, van = 0): string => {
  const [a, b] = [x - w / 2, x + w / 2];
  const l = a + w * van;
  return `M${r1(l)} ${r1(y + 4)}C${r1(l)} ${r1(y + (van ? 2 : 0.4))} ${r1(l + w * 0.18)} ${r1(y)} ${r1(x + w * van * 0.3)} ${r1(y)}C${r1(b - w * 0.16)} ${r1(y)} ${r1(b)} ${r1(y + 1)} ${r1(b)} ${r1(y + 4.4)}C${r1(b + 0.3)} ${r1(y + 9)} ${r1(b - 0.5)} ${r1(tot - 3)} ${r1(b - 0.7)} ${r1(tot - 2)}C${r1(b - 1.2)} ${r1(tot + 0.4)} ${r1(l + 1.4)} ${r1(tot + 0.4)} ${r1(l + 0.5)} ${r1(tot - 2)}C${r1(l + 0.4)} ${r1(tot - 4)} ${r1(l - 0.1)} ${r1(y + 9)} ${r1(l)} ${r1(y + 4)}Z`;
};
const PALM = 'M-7.6 1.4C-7.8 -1.4 -9.8 -3.6 -11.2 -7.6C-12.4 -11.4 -11.8 -17 -11.6 -21.4C-11.4 -24.4 -8.8 -25.4 -6 -25.6C-3.4 -26.8 0 -26.8 2.6 -26C6 -25.8 9.6 -24.6 11 -21.4C12 -17.6 12.4 -12.4 11 -8C10.2 -4.6 8 -2 7.6 1.4Z';

type Teken = (huid: Huid) => ReactNode;
/** The poses that only the word pictures use, put here when those load (./handMeer.tsx): the start of the app does without them. */
export const MEER: Partial<Record<HandPose, Teken>> = {};
export const deel = (huid: Huid, d: string) => <path d={d} fill={huid.s} />;
export const streep = (huid: Huid, d: string, o = 0.5, w = 0.8) => <path className="pic-fine" d={d} fill="none" stroke={huid.lijn} strokeWidth={w} strokeLinecap="round" opacity={o} />;

/** Four fingers folded over each other's edge: the middle height, the width, the tip and the knuckle of each. */
export const rij = (huid: Huid, f: [number, number, number, number][], nagel?: number) => f.map(([y, h, tx, kx]) => <Vinger key={y} q={[[kx - h / 2 + 0.6, y - 0.5], [(kx * 2 + tx) / 3, y - 0.7], [(kx + tx * 2) / 3, y - 0.2], [tx - 1.6, y + 1]]} w={h} huid={huid} nagel={nagel} knok />);

/** The hand of one pose, in the box of `Hand`: the wrist at 0, the fingers up. */
export function handVorm(pose: HandPose, s: string, sh: string, rechts = true): ReactNode {
  const huid: Huid = { s, sh, lijn: diep(sh), rechts };
  if ((globalThis as { SIMPEL?: number }).SIMPEL) return simpel(pose, huid);
  const meer = MEER[pose];
  if (meer) return meer(huid);
  const lijn = (d: string, o?: number, w?: number) => streep(huid, d, o, w);
  const schaduw = (d: string, o = 0.45) => <path d={d} fill={sh} opacity={o} />;
  const vlak = (d: string) => deel(huid, d);
  switch (pose) {
    case 'open':
      return (
        <>
          <Vinger q={[[8.2, -18], [10, -28], [10.9, -33], [11.8, -38.6]]} w={5.7} huid={huid} plooi />
          <Vinger q={[[-7.8, -20], [-9.5, -31.6], [-10.2, -37.4], [-10.6, -44]]} w={6.7} huid={huid} plooi />
          <Vinger q={[[3, -21], [4, -33.6], [4.5, -39.8], [5, -46.4]]} w={6.6} huid={huid} plooi />
          <Vinger q={[[-2.5, -21], [-3, -34.6], [-3.2, -41.6], [-3.3, -48.6]]} w={6.9} huid={huid} plooi />
          {vlak(PALM)}
          {/* The thumb, out of its ball, with the web of skin to the index finger */}
          <Vinger q={[[-5.6, -7], [-13, -14.4], [-17.8, -19.4], [-21.6, -27]]} w={7.8} huid={huid} duim plooi />
          {vlak('M-7.6 1.2C-7.8 -1.4 -10 -4.4 -12.8 -8.6L-13.4 -9.6L-10.4 -21.4C-9.4 -18.8 -8.4 -17 -6 -15.4C-3 -12.8 -1.6 -8.6 -2.6 -4C-3 -1.6 -3.6 .2 -3.8 1.4Z')}
          {schaduw('M11 -8C12.4 -12.4 12 -17.6 11 -21.4C9.4 -18 9.4 -12 7.6 -8C6 -4.6 4.8 -2 4.2 1.4H7.6C8 -2 10.2 -4.6 11 -8Z')}
          {schaduw('M-3 -15.4C1 -18 5 -17.4 6.8 -14C6.4 -9 3 -5 -.6 -4C-.6 -8.4 -1.4 -12.4 -3 -15.4Z', 0.26)}
          {lijn('M-10.6 -16.4C-5 -16.4 -1.6 -10.6 -3 -3', 0.55, 0.8)}
          {lijn('M-9 -17.6C-4 -17.4 2.4 -15.4 6.4 -11.4M10 -18.4C6 -17.6 0 -19 -2.8 -23', 0.42)}
          {lijn('M-8.4 -25C-7.4 -24.2 -6.4 -24.2 -5.8 -25.2M-.6 -26Q.2 -25 1.2 -25.8M5.4 -25.2Q6.4 -24 7.4 -24.4', 0.55)}
        </>
      );
    case 'thumb':
      return (
        <>
          {vlak('M-7.6 1.4C-7.6 -2 -9.8 -5 -10 -10C-10 -15 -8 -18.4 -7 -23L1.8 -24C4 -21 6 -21 7 -20C9 -14 8.8 -6 7.6 1.4Z')}
          {/* The four fingers, folded into the hand, lie on each other */}
          {[-4.6, -9.2, -14, -18.8].map((y, i) => <Vinger key={y} q={[[-1.6 + i * 0.4, y - 0.4], [3, y - 0.8], [7, y - 0.6], [11 + (i % 3 ? 1 : 0), y + 0.4]]} w={5 + i * 0.25} huid={huid} />)}
          <Vinger q={[[-2.6, -11], [-2.6, -23], [-3.2, -30], [-5.8, -39.4]]} w={8.4} huid={huid} duim nagel={-0.4} />
          {vlak('M-7.6 1.4C-7.6 -2 -9.8 -5 -10 -10C-10 -14 -8.4 -17 -7.2 -21L1.2 -20C2 -14 1.6 -6 -1 1.4Z')}
          {lijn('M1.4 -20.4C2.2 -14.6 1.8 -7.6 -.2 -2.4', 0.5, 0.8)}
        </>
      );
    default: {
      const point = pose === 'point';
      // Four fingers folded down side by side: [x, top, width, tip]; the middle one's knuckle is the highest
      const f: [number, number, number, number][] = [[9.8, -23, 6, -11], [4.3, -25.9, 6.7, -10], [-1.9, -27.4, 7.1, -9.8], [-8.2, -26, 6.9, -10]];
      return (
        <>
          {vlak('M-7.6 1.4C-7.8 -1.8 -11.2 -3.6 -12 -8.4L-11.4 -20H12.6C13.2 -14 12.8 -9 11 -5.6C9.4 -2.8 8 -1.2 7.6 1.4Z')}
          {point && <Vinger q={[[-7.6, -13], [-8.8, -28], [-9, -35], [-8.4, -45]]} w={7.2} huid={huid} plooi />}
          {f.slice(0, point ? 3 : 4).map(([x, top, w, tip]) => (
            <g key={x}>
              <path d={kootje(x, top, w, tip)} fill={s} />
              <path d={kootje(x, top, w, tip, 0.2)} fill={sh} opacity=".3" />
              <path d={kootje(x, top, w, tip, 0.62)} fill={sh} opacity=".35" />
              <path d={kootje(x, top, w, tip)} fill="none" stroke={huid.lijn} strokeWidth=".6" opacity=".55" />
              {lijn(`M${r1(x - w * 0.28)} ${r1(top + 5.4)}Q${x} ${r1(top + 6.4)} ${r1(x + w * 0.28)} ${r1(top + 5.4)}`, 0.3, 0.6)}
            </g>
          ))}
          {/* The thumb lies across the index and the middle finger; under it the ball of the thumb */}
          <path d={vinger([[-7.4, -6], [-7.2, -10.8], [-2, -12.8], [6, -11.2]], 7.6, true)} fill={huid.lijn} opacity=".35" />
          <Vinger q={[[-8, -6.4], [-8, -12], [-2.6, -14.6], [5, -13.6]]} w={7.6} huid={huid} duim nagel={-0.5} />
          {vlak('M-7.6 1.2C-7.8 -1.8 -10.8 -3.4 -11.8 -7.4C-11.2 -10.2 -5.6 -10 -4 -7C-2.6 -4.4 -2.6 -1.4 -2.8 1.2Z')}
          {lijn('M-4.4 -8.4C-2.4 -5.8 -2.2 -3 -2.8 0', 0.4, 0.8)}
        </>
      );
    }
  }
}

/** Proef B: one quiet shape, the fingers together, no nails or creases; a little smaller. */
function simpel(pose: HandPose, h: Huid): ReactNode {
  const vuist = 'M-6.6 2C-6.8 -3 -10.4 -5 -10.8 -11C-11.2 -19 -8 -24.6 0 -24.8C8 -24.8 11.4 -20 11 -12C10.8 -6 6.8 -3 6.6 2Z';
  const duim = 'M-9.6 -8C-9.6 -14.4 -4 -16.6 3.4 -15.4C6.4 -14.8 6.6 -10.6 3.6 -10.2C-.6 -9.8 -3 -8.8 -4 -5Z';
  const vlak = 'M-6.4 2C-6.8 -3 -9.6 -6 -9.8 -14C-10 -24 -7 -40 0 -42C7 -42 9.8 -24 9.6 -13C9.4 -6 6.6 -3 6.4 2Z';
  const duimop = 'M-8 -5C-13 -10 -17.6 -16 -18.4 -22.6C-18 -26 -14 -26 -12.6 -22.8C-11 -19 -9 -17 -5 -14Z';
  const open = ['open', 'stop', 'side', 'press', 'palm', 'velduim'].includes(pose);
  return (
    <g transform="scale(.86)">
      {open && <path d={duimop} fill={h.s} />}
      <path d={open ? vlak : vuist} fill={h.s} />
      <path d={open ? 'M9.6 -13C9.4 -6 6.6 -3 6.4 2H1.6C2.4 -6 5.4 -10 5.6 -20C5.8 -30 4 -38 1.6 -41.8C7.4 -40 9.8 -24 9.6 -13Z' : 'M11 -12C10.8 -6 6.8 -3 6.6 2H2C3 -5 6.6 -8 7 -14C7.2 -19 5.4 -23 2.4 -24.7C8.8 -24.4 11.4 -19.6 11 -12Z'} fill={h.sh} opacity=".45" />
      {!open && <path d={duim} fill={h.s} />}
      {!open && <path d="M-4 -5C-3 -8.8 -.6 -9.8 3.6 -10.2" fill="none" stroke={h.lijn} strokeWidth="1" opacity=".5" strokeLinecap="round" />}
    </g>
  );
}
