import { zetBij } from './film';
import { gelijk, lengte, omtrek, type Punt } from './omtrek';
import { figuur } from './licht';
import { later } from './stof';

/**
 * "Getekend" (Xavier, 28 December 2026: "dat je een beetje het gevoel krijgt dat iemand dit handmatig heeft getekend",
 * "strepen die het nog meer 3d maken", "minder streep achtig", "de lijnen nog iets meer handmatig"): a pencil over
 * every word picture, on top of the light of ./licht.ts. Two things, both made from the shapes themselves:
 *
 * - soft strokes across each bigger shape that go round it (light on the left, dark on the right), with a little grain;
 *   the shape's own fill becomes a pattern of that fill with the strokes on it, so they move along with the shape;
 * - a loose line behind the drawing: every shape once more, a bit bigger and uneven, so only the outer edge of the whole
 *   shows. A shape that moves takes its line along (`volg`).
 *
 * Not on icons (64 px and smaller) and not on the safety signs. Comes with ./wordsRest.ts, not in the start.
 */
const NS = 'http://www.w3.org/2000/svg';
const LIJN = '#4a3a32';
type Deel = { el: SVGGeometryElement; d: string; maat: number; vul: SVGPathElement; los?: SVGPathElement; m: string; vanaf: Element; zaad: number };
const VORMEN = 'path,rect,ellipse,circle,polygon,line,polyline';
const NIET = '.pic-ground, defs, clipPath, mask, pattern';
/** Cut off by something else, or a dashed line: a line round it would stick out. */
const AFGEKNIPT = '[clip-path], [mask], [stroke-dasharray]';

const maak = (tag: string, attrs: Record<string, string | number>, bij?: Element): SVGElement => {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  bij?.appendChild(el);
  return el;
};
/** The same numbers for the same seed: a word looks the same every time. */
const dobbel = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

let teller = 0;
let korrel = '';
/** The grain of the paper, made on the phone itself, once: dark and light specks, almost see-through. */
function papier(): string {
  if (korrel) return korrel;
  const N = 160;
  const doek = document.createElement('canvas');
  doek.width = doek.height = N;
  const pen = doek.getContext('2d');
  if (!pen) return '';
  const rnd = dobbel(29);
  const ruw = Array.from({ length: N * N }, rnd);
  const beeld = pen.createImageData(N, N);
  for (let i = 0; i < N * N; i++) {
    const [x, y] = [i % N, (i / N) | 0];
    let som = 0;
    for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]] as const) som += ruw[((y + b) % N) * N + ((x + a) % N)];
    const v = som / 4 - 0.5;
    beeld.data.set(v > 0 ? [255, 250, 238, v * 95] : [16, 20, 40, -v * 80], i * 4);
  }
  pen.putImageData(beeld, 0, 0);
  return (korrel = doek.toDataURL());
}

/** A matrix as plain numbers: much quicker than DOMMatrix. */
type M = { a: number; b: number; c: number; d: number; e: number; f: number };
const EEN: M = { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
const keer = (p: M, q: M): M => ({
  a: p.a * q.a + p.c * q.b, b: p.b * q.a + p.d * q.b, c: p.a * q.c + p.c * q.d, d: p.b * q.c + p.d * q.d,
  e: p.a * q.e + p.c * q.f + p.e, f: p.b * q.e + p.d * q.f + p.f,
});

/** The transform of one element, read again only when its text changed: a film asks for hundreds, every moment. */
const gelezen = new WeakMap<Element, [string, M]>();
function eigenPlek(el: Element): M | undefined {
  const tekst = el.getAttribute('transform');
  if (!tekst) return undefined;
  const oud = gelezen.get(el);
  if (oud?.[0] === tekst) return oud[1];
  const lijst = (el as SVGGraphicsElement).transform.baseVal;
  let m = EEN;
  for (let i = 0; i < lijst.numberOfItems; i++) m = keer(m, lijst.getItem(i).matrix);
  gelezen.set(el, [tekst, m]);
  return m;
}

/** What is known of the groups at this moment, so shapes in one group share it. */
type Weet = Map<Element, M>;
/** From the shape's own numbers to those of `top` (120 x 120 on the card), by the transforms on the way up. */
function plek(el: Element, top: Element, weet?: Weet): M {
  if (el === top) return EEN;
  const al = weet?.get(el);
  if (al) return al;
  const boven = el.parentElement ? plek(el.parentElement, top, weet) : EEN;
  const eigen = eigenPlek(el);
  const m = eigen ? keer(boven, eigen) : boven;
  weet?.set(el, m);
  return m;
}
const tekst = (m: M): string => `matrix(${[m.a, m.b, m.c, m.d, m.e, m.f].map((n) => +n.toFixed(4)).join(' ')})`;

/** See-through on the way (its own opacity or that of a group): not a solid shape. */
const dekking = (el: Element, top: Element, weet?: Map<Element, number>): number => {
  if (el === top) return 1;
  const al = weet?.get(el);
  if (al !== undefined) return al;
  const o = Number(el.getAttribute('opacity') ?? 1) * Number((el as SVGElement).style.opacity || 1) * (el.parentElement ? dekking(el.parentElement, top, weet) : 1);
  weet?.set(el, o);
  return o;
};
const dekt = (el: Element, top: Element, weet?: Map<Element, number>): boolean => dekking(el, top, weet) > 0.85;

/** A colour that covers: not `none`, not a gradient that fades out. */
function vol(el: Element, wat: 'fill' | 'stroke'): string {
  const kleur = el.closest(`[${wat}]`)?.getAttribute(wat) ?? (wat === 'fill' ? '#000' : 'none');
  if (kleur === 'none' || kleur === 'transparent' || Number(el.closest(`[${wat}-opacity]`)?.getAttribute(`${wat}-opacity`) ?? 1) < 0.85) return '';
  const id = /^url\("?#([^")]+)/.exec(kleur)?.[1];
  if (!id) return kleur;
  const bron = document.getElementById(id);
  return bron && !/pattern/i.test(bron.tagName) && [...bron.querySelectorAll('stop')].every((s) => Number(s.getAttribute('stop-opacity') ?? 1) > 0.9) ? kleur : '';
}

/** Skin: only a breath of it, or a face looks dirty. */
function huid(kleur: string): boolean {
  const hex = /(?:^#|licht-(?:stil-)?)([0-9a-f]{6})/i.exec(kleur)?.[1];
  if (!hex) return false;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return r > g && g > b && r - b > 25 && r - b < 115 && g / r > 0.55 && g / r < 0.88;
}

/** Paper and white coats stay clean. */
const wit = (kleur: string): boolean => { const hex = /(?:^#|licht-(?:stil-)?)([0-9a-f]{6})/i.exec(kleur)?.[1]; return !!hex && [0, 2, 4].every((i) => parseInt(hex.slice(i, i + 2), 16) > 215); };

/** The strokes round one shape: its fill becomes a pattern of that fill with the strokes on it. */
function streken(el: SVGGeometryElement, lijnen: Punt[][], kleur: string, m: M, defs: Element, rnd: () => number): void {
  const eigenPunten = lijnen.flatMap((p) => gelijk(p, Math.max(1e-3, lengte(p) / Math.max(8, 48 / lijnen.length))));
  const P = eigenPunten.map(([x, y]): Punt => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]);
  const n = P.length;
  let vlak = 0;
  P.forEach((p, i) => { const q = P[(i + 1) % n]; vlak += p[0] * q[1] - q[0] * p[1]; });
  if (Math.abs(vlak) < 44) return;
  const mx = P.reduce((a, p) => a + p[0], 0) / n;
  const my = P.reduce((a, p) => a + p[1], 0) / n;
  let [xx, yy, xy] = [0, 0, 0];
  for (const [x, y] of P) { xx += (x - mx) ** 2; yy += (y - my) ** 2; xy += (x - mx) * (y - my); }
  // The long way of the shape (`u`); the strokes go across it (`v`), towards the shade side
  const D = Math.sqrt((xx - yy) ** 2 + 4 * xy * xy);
  const lang = Math.sqrt((xx + yy + D) / Math.max(1e-6, xx + yy - D));
  const hoek = lang < 1.45 ? Math.PI / 2 : 0.5 * Math.atan2(2 * xy, xx - yy);
  let u: Punt = [Math.cos(hoek), Math.sin(hoek)];
  if (u[1] < 0 || (Math.abs(u[1]) < 0.2 && u[0] < 0)) u = [-u[0], -u[1]];
  let v: Punt = [-u[1], u[0]];
  if (v[0] * 0.75 + v[1] * 0.65 < 0) v = [-v[0], -v[1]];
  const langs = P.map((p) => (p[0] - mx) * u[0] + (p[1] - my) * u[1]);
  const dwars = P.map((p) => (p[0] - mx) * v[0] + (p[1] - my) * v[1]);
  const [u0, u1, v0, v1] = [Math.min(...langs), Math.max(...langs), Math.min(...dwars), Math.max(...dwars)];
  const W = v1 - v0;
  const [bx0, by0] = [0, 1].map((i) => Math.min(...eigenPunten.map((p) => p[i])));
  const box = { x: bx0, y: by0, width: Math.max(...eigenPunten.map((p) => p[0])) - bx0, height: Math.max(...eigenPunten.map((p) => p[1])) - by0 };
  if (W < 2.6 || !box.width || !box.height) return;

  const id = `potlood${teller++}`;
  // A gradient in the drawing's own numbers has to stay in them; the rest goes along with a shape that changes
  const eigen = document.getElementById(/^url\("?#([^")]+)/.exec(kleur)?.[1] ?? '')?.getAttribute('gradientUnits') === 'userSpaceOnUse';
  const [x, y, w, h] = eigen ? [box.x, box.y, box.width, box.height] : [0, 0, 1, 1];
  const [px, py] = [w * 0.02, h * 0.02];
  const units = eigen ? 'userSpaceOnUse' : 'objectBoundingBox';
  const pat = maak('pattern', { id, patternUnits: units, patternContentUnits: units, x: x - px, y: y - py, width: w + 2 * px, height: h + 2 * py }, defs);
  const g = maak('g', { transform: `translate(${px - x} ${py - y})` }, pat);
  maak('rect', { x: x - px, y: y - py, width: w + 2 * px, height: h + 2 * py, fill: kleur }, g);
  const det = m.a * m.d - m.b * m.c;
  const om = { a: m.d / det, b: -m.b / det, c: -m.c / det, d: m.a / det, e: (m.c * m.f - m.d * m.e) / det, f: (m.b * m.e - m.a * m.f) / det };
  const terug = keer(eigen ? EEN : { a: 1 / box.width, b: 0, c: 0, d: 1 / box.height, e: -box.x / box.width, f: -box.y / box.height }, om);
  const q = maak('g', { transform: `matrix(${[terug.a, terug.b, terug.c, terug.d, terug.e, terug.f].join(' ')})`, fill: 'none' }, g);

  const op = (a: number, b: number): string => `${(mx + u[0] * a + v[0] * b).toFixed(2)} ${(my + u[1] * a + v[1] * b).toFixed(2)}`;
  const k = huid(kleur) ? 0.25 : wit(kleur) ? 0.55 : 1;
  const [ax, ay] = op(0, v0).split(' ');
  const [bx, by] = op(0, v1).split(' ');
  const loop = (naam: string, kl: string, stops: [number, number][]): void => {
    maak('linearGradient', { id: id + naam, gradientUnits: 'userSpaceOnUse', x1: ax, y1: ay, x2: bx, y2: by }, defs).innerHTML =
      stops.map(([o, a]) => `<stop offset="${o}" stop-color="${kl}" stop-opacity="${a * k}"/>`).join('');
  };
  loop('d', '#141a30', [[0, 0.03], [0.12, 0], [0.4, 0.01], [1, 0.115]]);
  loop('l', '#fff8e8', [[0, 0.03], [0.24, 0.085], [0.62, 0]]);
  // Straight on something with straight edges, almost straight on a big lying face (the side of a van), else round
  const recht = /rect|polygon/.test(el.tagName) || (el.tagName === 'path' && !/[cqsa]/i.test(el.getAttribute('d') ?? ''));
  const bol = recht ? 0 : lang >= 1.45 && Math.abs(u[0]) > 0.8 && W > 14 ? W * 0.04 : Math.min(0.2 * W, 5);
  const stap = Math.max(0.55, Math.min(0.95, W / 16), (u1 - u0) / 90);
  const paden: Record<string, string> = {};
  for (let a = u0 - bol; a < u1 + 1; a += stap * (0.75 + 0.5 * rnd())) {
    const licht = rnd() < 0.42;
    const b0 = v0 + W * (licht ? 0.06 * rnd() : 0.15 + 0.35 * rnd());
    const b1 = licht ? v0 + W * (0.4 + 0.2 * rnd()) : v1;
    const boog = (b: number): number => a + bol * (1 - ((2 * (b - v0)) / W - 1) ** 2);
    const [e0, e1] = [boog(b0) + (rnd() - 0.5) * 0.5, boog(b1) + (rnd() - 0.5) * 0.5];
    const mid = (b0 + b1) / 2;
    const soort = `${licht ? 'l' : 'd'}${(Math.min(1, W / 14) * (1.5 + 1.7 * rnd())).toFixed(2)}`;
    paden[soort] = `${paden[soort] ?? ''}M${op(e0, b0)}Q${op(2 * boog(mid) - (e0 + e1) / 2, mid)} ${op(e1, b1)}`;
  }
  for (const [soort, d] of Object.entries(paden)) maak('path', { d, stroke: `url(#${id}${soort[0]})`, 'stroke-width': soort.slice(1) }, q);
  const blad = defs.querySelector('pattern[data-korrel]')?.id;
  if (k > 0.5 && blad) maak('rect', { x: (mx - 90).toFixed(1), y: (my - 90).toFixed(1), width: 180, height: 180, fill: `url(#${blad})` }, q);
  el.setAttribute('fill', `url(#${id})`);
}

const binnen = ([x, y]: Punt, p: Punt[]): boolean => {
  let in_ = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) in_ = !in_;
  return in_;
};

/** The loose line of one shape, in the shape's own numbers: `s` is how many of those are one of the card's. */
function rand(lijnen: Punt[][], s: number, sw: number, gevuld: boolean, seed: number, donker: Punt): [string, string] {
  const rnd = dobbel(seed);
  const golf = (): ((x: number) => number) => {
    const a = [0, 1, 2, 3].map((i) => [rnd() * 6.28, 0.16 + rnd() * 0.5, 2.1 * (1 + i * 0.4)]);
    return (x) => a.reduce((t, [f, w, d]) => t + Math.sin(x * w + f) / d, 0);
  };
  const heel = lijnen.reduce((t, p) => t + lengte(p), 0) / s;
  const dicht = Math.max(0.9, heel / 260);
  let [dik, los] = ['', ''];
  for (const lijn of lijnen) {
    const len = lengte(lijn) / s;
    const P = gelijk(lijn, dicht * s);
    const stap = len / (P.length - 1);
    let vlak = 0;
    P.forEach((p, i) => { const q = P[(i + 1) % P.length]; vlak += p[0] * q[1] - q[0] * p[1]; });
    // A hole in the shape: its line goes inwards
    const gat = lijnen.filter((q) => q !== lijn && binnen(lijn[0], q)).length % 2 ? -1 : 1;
    const kant = vlak > 0 ? gat : -gat;
    const [w, z] = [golf(), golf()];
    const naar = P.map((_, i): Punt => {
      const [a, b] = [P[Math.max(0, i - 1)], P[Math.min(P.length - 1, i + 1)]];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      return [(kant * (b[1] - a[1])) / l, (-kant * (b[0] - a[0])) / l];
    });
    const uit = (i: number, o: number): string => `${(P[i][0] + naar[i][0] * o * s).toFixed(2)} ${(P[i][1] + naar[i][1] * o * s).toFixed(2)}`;
    if (!gevuld) { dik += `M${P.map((_, i) => uit(i, 0.16 * w(i * stap))).join('L')}`; continue; }
    // Heavier on the shade side, gone here and there
    dik += `M${P.map((_, i) => uit(i, sw / 2 + Math.max(-0.1, 0.3 + 0.16 * (naar[i][0] * donker[0] + naar[i][1] * donker[1]) + 0.26 * w(i * stap) + 0.05 * (rnd() - 0.5)))).join('L')}Z`;
    // The second try of the pencil, on some stretches only
    if (len < 45) continue;
    let aan = false;
    for (let i = 0; i < P.length; i++) {
      const q = z(i * stap * 0.55) - 0.28;
      if (q > 0) los += (aan ? 'L' : 'M') + uit(i, sw / 2 + 0.45 + 1.2 * q);
      aan = q > 0;
    }
  }
  return [dik, los];
}

/** What makes the shape: when this changes in a film, its line is drawn again. */
const MATEN: Record<string, string[]> = {
  path: ['d'], rect: ['x', 'y', 'width', 'height', 'rx'], ellipse: ['cx', 'cy', 'rx', 'ry'], circle: ['cx', 'cy', 'r'],
  line: ['x1', 'y1', 'x2', 'y2'], polygon: ['points'], polyline: ['points'],
};
const vorm = (el: Element): string => MATEN[el.tagName].reduce((t, k) => `${t},${el.getAttribute(k) ?? ''}`, el.getAttribute('stroke-width') ?? '');

/** Its size in half doublings: a shape that grows a lot in a film needs a line of its new size, not a stretched one. */
const maat = (s: number): number => Math.round(Math.log2(s) * 2);

/** `gezien`: the shapes that are done (Infinity), or were still too small to draw round (their size then). */
type Werk = { delen: Deel[]; lijnen: SVGElement; defs: Element; top: Element; gezien: WeakMap<Element, number>; spiegel: Map<Element, SVGElement> };
const bezig = new WeakMap<Element, Werk>();

/** The place in the line's layer for a shape: the same moving groups (`Move`, styles.css .mv-*) as above the shape. */
function groepVoor(el: Element, top: Element, laag: Element, spiegel: Map<Element, SVGElement>): [Element, Element] {
  let mv: Element | null = el.parentElement;
  while (mv && mv !== top && !(/\bmv-/.test(mv.getAttribute('class') ?? '') && !mv.classList.contains('mv-film'))) mv = mv.parentElement;
  if (!mv || mv === top) return [laag, top];
  let g = spiegel.get(mv);
  if (!g) {
    const [ouder, vanaf] = groepVoor(mv, top, laag, spiegel);
    const plaats = maak('g', { transform: tekst(plek(mv.parentElement!, vanaf)) }, ouder);
    g = mv.cloneNode() as SVGElement;
    g.removeAttribute('id');
    plaats.appendChild(g);
    // Grows from its own edge (styles.css): the edge of the real one, also when some of it has no line
    if (/mv-(grow|sag)/.test(mv.getAttribute('class')!)) {
      const b = (mv as SVGGraphicsElement).getBBox();
      const onder = mv.classList.contains('mv-sag');
      g.style.transformBox = 'view-box';
      g.style.transformOrigin = onder ? `${b.x + b.width / 2}px ${b.y + b.height}px` : `${b.x}px ${b.y + b.height / 2}px`;
    }
    spiegel.set(mv, g);
  }
  return [g, mv];
}

function voegToe({ top, lijnen: laag, defs, gezien, spiegel }: Omit<Werk, 'delen'>, bron: Element): Deel[] {
  const nieuw: Deel[] = [];
  let nr = 0;
  for (const el of bron.querySelectorAll<SVGGeometryElement>(VORMEN)) {
    nr++;
    const toen = gezien.get(el) ?? 0;
    // Still see-through or without a size: perhaps later in the film
    if (toen === Infinity || !dekt(el, top)) continue;
    const m = plek(el, top.parentElement!);
    const schaal = Math.sqrt(Math.abs(m.a * m.d - m.b * m.c));
    if (!Number.isFinite(schaal) || schaal <= Math.max(0.001, toen * 1.4)) continue;
    gezien.set(el, Infinity);
    // A drawing within the drawing (a small portrait) has a size of its own
    if (el.closest(NIET) || el.ownerSVGElement !== top.parentElement?.closest('svg')) continue;
    const vulling = /^(line|polyline)$/.test(el.tagName) ? '' : vol(el, 'fill');
    const streep = vol(el, 'stroke');
    if (!vulling && !streep) continue;
    const lijnen = omtrek(el);
    if (lijnen.reduce((t, p) => t + lengte(p), 0) * schaal < 5) { gezien.set(el, schaal); continue; }
    if (vulling) streken(el, lijnen, vulling, m, defs, dobbel(7 + nr * 97));
    if (el.closest(AFGEKNIPT)) continue;
    const [bij, vanaf] = groepVoor(el, top, laag, spiegel);
    const sw = streep ? Number(el.closest('[stroke-width]')?.getAttribute('stroke-width') ?? 1) * schaal : 0;
    // The shade side (right and down on the card) in the shape's own numbers
    const donker: Punt = [(m.a * 0.6 + m.b * 0.8) / schaal, (m.c * 0.6 + m.d * 0.8) / schaal];
    const zaad = 11 + nr * 131;
    const [dik, los] = rand(lijnen, 1 / schaal, sw, !!vulling, zaad, donker);
    const plaats = tekst(plek(el, vanaf));
    const vul = maak('path', vulling ? { d: dik, fill: LIJN, 'fill-rule': 'evenodd', transform: plaats } : { d: dik, fill: 'none', stroke: LIJN, 'stroke-width': ((sw + 0.62) / schaal).toFixed(3), transform: plaats }, bij) as SVGPathElement;
    const tweede = los ? (maak('path', { d: los, fill: 'none', stroke: LIJN, 'stroke-width': (0.24 / schaal).toFixed(3), 'stroke-opacity': 0.6, transform: plaats }, bij) as SVGPathElement) : undefined;
    nieuw.push({ el, d: vorm(el), maat: maat(schaal), vul, los: tweede, m: plaats, vanaf, zaad });
  }
  return nieuw;
}

/** The pencil over one drawing (its own <g> in the picture's svg). */
export function potlood(top: SVGGElement): void {
  const svg = top.ownerSVGElement;
  if (!svg?.classList.contains('word-pic') || svg.classList.contains('word-pic-small') || !top.isConnected || bezig.has(top)) return;
  for (const oud of svg.querySelectorAll(':scope > .potlood')) oud.remove();
  const laag = maak('g', { class: 'potlood' });
  const id = `potlood${teller++}`;
  const defs = maak('defs', {}, laag);
  const { width, height } = svg.viewBox.baseVal;
  defs.innerHTML = `<clipPath id="${id}"><rect x="-1" y="-1" width="${width + 2}" height="${height + 1}"/></clipPath>`;
  const blad = papier();
  if (blad) maak('image', { href: blad, width: 30, height: 30 }, maak('pattern', { id: `${id}p`, 'data-korrel': '', patternUnits: 'userSpaceOnUse', width: 30, height: 30 }, defs));
  laag.setAttribute('clip-path', `url(#${id})`);
  svg.insertBefore(laag, top);
  // A slab stands a little turned (`turned` in ./licht.ts): its line as well
  const lijnen = maak('g', top.hasAttribute('transform') ? { transform: top.getAttribute('transform')! } : {}, laag);
  const werk = { lijnen, defs, top, gezien: new WeakMap<Element, number>(), spiegel: new Map<Element, SVGElement>() };
  bezig.set(top, { ...werk, delen: voegToe(werk, top) });
}

/** A film drew its next moment (./film.tsx): the lines go along with their shapes. */
function volg(film: SVGGElement): void {
  const top = film.closest('[data-licht]');
  const werk = top && bezig.get(top);
  if (!werk) return;
  const { delen } = werk;
  delen.push(...voegToe(werk, film));
  werk.delen = delen.filter((deel) => {
    if (deel.el.isConnected) return true;
    deel.vul.remove();
    deel.los?.remove();
    return false;
  });
  // By the group it is measured from
  const plekken = new Map<Element, Weet>();
  const dicht = new Map<Element, number>();
  for (const deel of werk.delen) {
    if (!film.contains(deel.el)) continue;
    const zicht = dekt(deel.el, werk.top, dicht) ? '' : 'none';
    let weet = plekken.get(deel.vanaf);
    if (!weet) plekken.set(deel.vanaf, (weet = new Map()));
    const m = tekst(plek(deel.el, deel.vanaf, weet));
    const d = vorm(deel.el);
    for (const p of [deel.vul, deel.los]) {
      if (!p) continue;
      if (p.style.display !== zicht) p.style.display = zicht;
      if (m !== deel.m) p.setAttribute('transform', m);
    }
    if (d === deel.d && m === deel.m) continue;
    deel.m = m;
    const n = plek(deel.el, werk.top.parentElement!);
    const s = Math.sqrt(Math.abs(n.a * n.d - n.b * n.c));
    if (s < 0.001 || (d === deel.d && maat(s) === deel.maat)) continue;
    [deel.d, deel.maat] = [d, maat(s)];
    const gevuld = deel.vul.getAttribute('fill') !== 'none';
    const sw = vol(deel.el, 'stroke') ? Number(deel.el.closest('[stroke-width]')?.getAttribute('stroke-width') ?? 1) * s : 0;
    const [dik, los] = rand(omtrek(deel.el), 1 / s, sw, gevuld, deel.zaad, [(n.a * 0.6 + n.b * 0.8) / s, (n.c * 0.6 + n.d * 0.8) / s]);
    deel.vul.setAttribute('d', dik);
    deel.los?.setAttribute('stroke-width', (0.24 / s).toFixed(3));
    if (!gevuld) deel.vul.setAttribute('stroke-width', ((sw + 0.62) / s).toFixed(3));
    deel.los?.setAttribute('d', los);
  }
}

/**
 * The moving cast (components/Characters.tsx): the strokes and the grain only, in the fill of each shape, so they go
 * along with an arm that turns. No loose line: it lies behind the whole drawing and would stay where it was.
 * Again after another pose, for the shapes that came with it.
 */
function kleurFiguur(svg: SVGSVGElement): void {
  if (svg.classList.contains('ch-headonly') || Number(svg.getAttribute('height')) <= 64) return;
  let defs = svg.querySelector(':scope > .potlood');
  if (!defs) {
    defs = maak('defs', { class: 'potlood' }, svg);
    const blad = papier();
    if (blad) maak('image', { href: blad, width: 30, height: 30 }, maak('pattern', { id: `potlood${teller++}p`, 'data-korrel': '', patternUnits: 'userSpaceOnUse', width: 30, height: 30 }, defs));
  }
  let nr = 0;
  const nog = new Set<string>();
  for (const el of svg.querySelectorAll<SVGGeometryElement>(VORMEN)) {
    nr++;
    const al = /^url\(#(potlood\d+)\)/.exec(el.getAttribute('fill') ?? '')?.[1];
    if (al) { nog.add(al); continue; }
    if (el.closest(`${NIET}, .ch-eyes, .ch-shadow`) || /line$/.test(el.tagName) || !dekt(el, svg)) continue;
    const kleur = vol(el, 'fill');
    if (!kleur) continue;
    streken(el, omtrek(el), kleur, plek(el, svg), defs, dobbel(7 + nr * 97));
    const nu = /^url\(#(potlood\d+)\)/.exec(el.getAttribute('fill') ?? '')?.[1];
    if (nu) nog.add(nu);
  }
  // What belonged to a hand or a thing that is gone
  for (const oud of defs.querySelectorAll('[id]')) if (!oud.hasAttribute('data-korrel') && !nog.has(oud.id.replace(/[dl]$/, ''))) oud.remove();
}
figuur.kleur = (svg) => { try { kleurFiguur(svg); } catch { /* the figure stays as it is */ } };

// After the light (./licht.ts), which comes right after `later`; before the screen is drawn
later.push((g) => queueMicrotask(() => potlood(g)));
// Decoration only: a phone that cannot do this still has to get its film
zetBij((film) => { try { volg(film); } catch { /* the drawing goes on without its line */ } });
if (typeof document !== 'undefined') for (const g of document.querySelectorAll<SVGGElement>('svg.word-pic > g[data-licht]')) potlood(g);
if (typeof document !== 'undefined') for (const svg of document.querySelectorAll<SVGSVGElement>('svg.ch')) figuur.kleur(svg);
