import type { JSX } from 'react';
import { bovenop, kijk, voor, zij } from './ruimte';
import { at, blok, r1, teken, tint, type Plane, type Teken } from './teken';

/** Trees and bushes in "Echt licht". */

type Bol = readonly [x: number, y: number, r: number];
const GROEN = '#3a8a45';

/** The colour in the sun: green leaves turn warm and yellowish there, blossom and leaves at night only lighter. */
const zon = (hex: string, k: number) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
  if (g < r || g < b ) return tint(hex, k);
  if (g < 100) return tint(hex, k * 0.35);
  return `#${[r + (196 - r) * k, g + (222 - g) * k, b + (96 - b) * k].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
};

/** The paths of leaves on clumps with a ragged edge: the mass of each clump, and the leaves from dark to light. `dicht`: how many leaves, `maat`: how big. */
function loofpaden(bollen: readonly Bol[], dicht = 1, maat = 1) {
  // Always the same "random" leaves, so the picture is the same everywhere
  let zaad = 7;
  const kans = () => (zaad = (zaad * 16807) % 2147483647) / 2147483647;
  const lagen = ['', '', '', ''];
  const blaadje = (x: number, y: number, l: number, t: number) => {
    const [u, v] = [Math.cos(t) * l, Math.sin(t) * l];
    return `M${r1(x)} ${r1(y)}q${r1(u * 0.5 - v * 0.42)} ${r1(v * 0.5 + u * 0.42)} ${r1(u)} ${r1(v)}q${r1(-u * 0.5 + v * 0.42)} ${r1(-v * 0.5 - u * 0.42)} ${r1(-u)} ${r1(-v)}z`;
  };
  // The mass of a clump: no circle but small lobes, each a bit further out or in, with leaves that stick out of it
  const massa = bollen.map(([x, y, r]) => {
    const n = Math.round(6 + r * 0.45);
    const p = Array.from({ length: n }, (_, i) => {
      const a = ((i + (kans() - 0.5) * 0.5) / n) * 2 * Math.PI;
      const d = r * (0.8 + kans() * 0.2);
      return [x + Math.cos(a) * d, y + Math.sin(a) * d, a] as const;
    });
    let d = `M${r1(p[0]![0])} ${r1(p[0]![1])}`;
    let rand = '';
    p.forEach(([px, py, a], i) => {
      const q = p[(i + 1) % n]!;
      const m = a + Math.PI / n;
      d += `Q${r1((px + q[0]) / 2 + Math.cos(m) * r * 0.2)} ${r1((py + q[1]) / 2 + Math.sin(m) * r * 0.2)} ${r1(q[0])} ${r1(q[1])}`;
      for (const s of [0.1, 0.5, 0.8]) rand += blaadje(px + (q[0] - px) * s, py + (q[1] - py) * s, (2.6 + Math.min(r, 20) * 0.13 + kans() * 1.4) * maat, m + (kans() - 0.5) * 1.8);
    });
    return `${d}Z${rand}`;
  });
  for (const [x, y, r] of bollen) {
    for (let i = 0; i < (r * r * 0.2 + 8) * dicht; i++) {
      const a = kans() * 2 * Math.PI;
      const d = Math.sqrt(kans());
      const [nx, ny] = [Math.cos(a) * d, Math.sin(a) * d];
      const licht = -nx * 0.55 - ny * 0.85 + (kans() - 0.5) * 0.7;
      const l = (1.9 + Math.min(r, 20) * 0.1 + kans() * 1.2) * maat;
      const t = kans() * Math.PI;
      const k = licht > 0.55 ? 3 : licht > 0.15 ? 2 : licht > -0.35 ? 1 : 0;
      lagen[k] += blaadje(x + nx * r, y + ny * r, l, t);
    }
  }
  return { massa, lagen };
}
/** How dark a clump is: `y` its middle, from the top of the crown to its foot. */
const diepte = (bollen: readonly Bol[]) => {
  const boven = Math.min(...bollen.map(([, y, r]) => y - r));
  const onder = Math.max(...bollen.map(([, y, r]) => y + r));
  return (y: number) => 0.02 - (0.42 * (y - boven)) / (onder - boven);
};
const LICHT = [-0.42, -0.14, 0.14, 0.4];
const bladkleur = (kleur: string, k: number) => (k > 0 ? zon(kleur, k * 1.5) : tint(kleur, k));

/** Leaves on clumps with a ragged edge: dark underneath and in the shade, light where the sun falls (the top left). */
function blad(bollen: readonly Bol[], kleur: string): JSX.Element {
  const { massa, lagen } = loofpaden(bollen);
  const donker = diepte(bollen);
  return (
    <g className="echt">
      {bollen.map(([, y], i) => (
        <path key={i} d={massa[i]} fill={tint(kleur, donker(y))} />
      ))}
      {LICHT.map((k, i) => (
        <path key={k} d={lagen[i]} fill={bladkleur(kleur, k)} />
      ))}
    </g>
  );
}
const kruinen: Record<string, JSX.Element> = {};
/** A crown of leaves on these clumps, in the 120 box. */
export function Kruin({ bollen, kleur = GROEN }: { bollen: readonly Bol[]; kleur?: string }) {
  return (kruinen[`${kleur}${bollen}`] ??= blad(bollen, kleur));
}
const BOOM: Bol[] = [
  [38, 40, 20],
  [82, 40, 19],
  [60, 26, 20],
  [28, 54, 14],
  [92, 54, 14],
  [48, 50, 18],
  [72, 50, 18],
];
/** The crown of a tree further off, in a drawing: its middle at (x, y), `r` wide to each side. */
export function loof(p: Teken, x: number, y: number, r: number, kleur = GROEN): void {
  const { massa, lagen } = loofpaden(BOOM, 0.3, 1.7);
  const donker = diepte(BOOM);
  p.g(`translate(${r1(x)} ${r1(y)}) scale(${(r / 46).toFixed(3)}) translate(-60 -42)`, () => {
    BOOM.forEach(([, by], i) => p.p(massa[i]!, tint(kleur, donker(by))));
    LICHT.forEach((k, i) => p.p(lagen[i]!, bladkleur(kleur, k)));
  });
}
const stam = teken('stam', (p) => {
  const bast = p.lin(196, 0, 290, 0, [0, '#b28a62'], [0.35, '#8a6240'], [1, '#4c3120']);
  p.p('M190 416C214 396 218 350 218 300L170 200L186 194L226 254L228 150H250L252 250L296 186L312 196L266 298C266 350 270 396 296 416C270 410 262 412 244 418C226 410 212 412 190 416Z', bast);
  p.l('M230 300C232 340 228 376 218 402M246 290C246 340 250 376 262 402M236 270C238 300 240 320 238 352', '#3a2416', 4, { o: 0.45 }).l('M224 300C222 340 220 370 210 396', '#d7b48a', 3, { o: 0.45 });
});
/** A whole tree: the trunk with its limbs and the crown in this colour. */
export function Boom({ kleur }: { kleur?: string }) {
  return (
    <g>
      {stam()}
      <Kruin bollen={BOOM} kleur={kleur} />
    </g>
  );
}
export const boom = () => (
  <g>
    <ellipse className="pic-ground" cx="60" cy="104" rx="32" ry="5" fill="#000" opacity=".16" />
    <Boom />
  </g>
);

/** A trimmed hedge from its corner: leaves on the front, the end and the top. */
export const heg = teken('heg', (p) => {
  const r = kijk(440, 130, 210, { hoek: 28, neer: 16, ver: 1800 }, [8, 472, 420]);
  const [mx, my] = r(220, 65, 0);
  p.grond(mx, my, 226, 36, 0.42);
  for (const x of [50, 160, 270, 390]) p.l(`M${at(r(x, 24, 0))}L${at(r(x, 24, 40))}`, '#6b4a2e', 14);
  let zaad = 11;
  const kans = () => (zaad = (zaad * 16807) % 2147483647) / 2147483647;
  const kant = (m: Plane, x0: number, y0: number, w: number, h: number, kleur: string) =>
    p.op(m, () => {
      p.p(blok(x0, y0, w, h, 10), p.lin(x0, y0, x0, y0 + h, [0, kleur], [1, tint(kleur, -0.3)]));
      for (const k of [-0.4, -0.15, 0.15, 0.4]) {
        let d = '';
        for (let i = 0; i < (w * h) / 420; i++) {
          const [x, y, t] = [x0 + kans() * w, y0 + kans() * h, kans() * Math.PI];
          const [u, v] = [Math.cos(t) * 17, Math.sin(t) * 17];
          d += `M${r1(x)} ${r1(y)}Q${r1(x + u * 0.5 - v * 0.4)} ${r1(y + v * 0.5 + u * 0.4)} ${r1(x + u)} ${r1(y + v)}Q${r1(x + u * 0.5 + v * 0.4)} ${r1(y + v * 0.5 - u * 0.4)} ${r1(x)} ${r1(y)}Z`;
        }
        p.p(d, tint(kleur, k));
      }
    });
  kant(bovenop(r, 210), 0, 0, 440, 130, '#6db356');
  kant(voor(r, 210, 440), 0, 0, 130, 186, '#28693a');
  kant(zij(r, 210, 0), 0, 0, 440, 186, GROEN);
});

