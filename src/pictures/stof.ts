import { HEX, holder, plain, soft, toward, zetMeer } from './licht';
import type { Plaat } from './platen';

/**
 * What a thing is made of (the owner, 25 December 2026: "je ziet nog te veel dat het opgebouwd is door standaard
 * vormen"). On top of the light of ./licht.ts, for every drawing at once: the depth of a flat thing, bare metal with
 * its bands of light and dark, the grain of wood, a shade that melts into the light instead of a hard edge, and a
 * shadow on the ground that is dark where the thing stands and fades out. Comes with the word pictures, not in the start.
 */
const NS = 'http://www.w3.org/2000/svg';

/** How deep a slab is: a sheet of paper is thin, a phone thicker (`data-dik` on its shape), a cupboard deep. */
const isPapier = (hex: string): boolean => [1, 3, 5].reduce((sum, i) => sum + parseInt(hex.slice(i, i + 2), 16), 0) > 650;

/** The side of the slab: its own shape, step by step further back, in its shade colour. */
function addDepth(g: SVGGElement, { n, dx, dy, diep }: Plaat): void {
  const slab = g.querySelectorAll('[fill]')[n];
  const hex = slab && ((slab as SVGElement).dataset.kant ?? plain(slab));
  if (!hex || !HEX.test(hex)) return;
  const papier = !diep && isPapier(hex);
  const dik = diep ? 13 : Number((slab as SVGElement).dataset.dik ?? (papier ? 1.3 : 7));
  const count = Math.ceil(dik);
  // A sheet has corners, not the round ones of a tablet
  if (papier && slab.tagName === 'rect' && Number(slab.getAttribute('rx')) < 7) slab.setAttribute('rx', '1');
  const own = slab.getAttribute('transform') ?? '';
  for (let i = count; i > 0; i--) {
    const side = slab.cloneNode() as SVGElement;
    side.setAttribute('fill', toward(hex, [16, 18, 38], papier ? (i === count ? 0.3 : 0.14) : i === count ? 0.5 : 0.4));
    side.removeAttribute('stroke');
    side.setAttribute('transform', `${own} translate(${((i * dik * dx) / count).toFixed(2)} ${((i * dik * dy) / count).toFixed(2)})`);
    side.setAttribute('class', 'pic-side');
    slab.parentNode!.insertBefore(side, slab);
  }
}

const gemaakt = new Set<string>();
/** An own gradient or pattern in the page's one hidden svg, made once. */
function maak(id: string, tag: string, attrs: Record<string, string | number>, inner: string): string {
  if (!gemaakt.has(id)) {
    const el = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries({ id, ...attrs })) el.setAttribute(k, String(v));
    el.innerHTML = inner;
    holder().appendChild(el);
    gemaakt.add(id);
  }
  return `url(#${id})`;
}
const stops = (list: [number, string, number?][]): string => list.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('');

const WIT = [255, 252, 244];
const DONKER = [18, 22, 40];
/** Bare metal: a bright band, the metal itself, the dark band of what it reflects, and a thin light edge. */
const METAAL = new Set(['#8a96a0', '#5d6a75', '#d0d7db', '#a6b0b7', '#9aa5ab']);
const metaal = (hex: string): string => maak(`licht-metaal-${hex.slice(1)}`, 'linearGradient', { x1: 0.15, y1: 0, x2: 0.7, y2: 1 },
  stops([[0, toward(hex, WIT, 0.3)], [0.2, toward(hex, WIT, 0.52)], [0.38, hex], [0.66, toward(hex, DONKER, 0.2)], [0.8, toward(hex, DONKER, 0.36)], [0.93, toward(hex, DONKER, 0.12)], [1, toward(hex, WIT, 0.06)]]));
/** Brass and gold. */
const messing = (hex: string): string => maak(`licht-messing-${hex.slice(1)}`, 'linearGradient', { x1: 0.15, y1: 0, x2: 0.7, y2: 1 },
  stops([[0, '#f1d98c'], [0.22, '#fff3c4'], [0.42, hex], [0.75, '#8d6a1a'], [1, '#c09a3c']]));

/** Not on a dog or a steak of the same brown: those stand in a `pic-glad`. */
const HOUT = new Set(['#b98a57', '#946a3f']);
/** The grain of wood: long uneven lines and a knot, lying or standing with the plank. */
const nerf = (staand: boolean): string => maak(`nerf-${staand ? 'staand' : 'liggend'}`, 'pattern', { width: 46, height: 17, patternUnits: 'userSpaceOnUse', ...(staand ? { patternTransform: 'rotate(90)' } : {}) },
  '<g fill="none" stroke="#5a3514" stroke-linecap="round"><path d="M0 2.2C9 1.2 15 3.4 24 2.4S39 1.6 46 2.2M0 9.6C8 10.6 13 7.2 20 7.4S33 11 46 9.6M0 14.8C12 13.8 26 15.8 46 14.8" stroke-width=".7" stroke-opacity=".34"/><path d="M4 5.4C13 4.6 19 6 27 5.2M31 12.6C36 12 41 12.9 45 12.4M2 12.2C8 12.8 14 11.6 19 12.2M33 5.4C37 6.6 41 6.6 46 5.6" stroke-width=".45" stroke-opacity=".3"/><path d="M22 9.2C23.6 8 26.6 8.2 27.4 9.4C26.4 10.6 23.4 10.6 22 9.2Z" stroke-width=".6" stroke-opacity=".4"/></g>');

/**
 * White on the white card: a sheet of paper, a coat or a cistern that stands free gets a thin grey edge, or its light
 * side is gone. White on top of something else stays as it is.
 */
function witteRand(g: SVGGElement): void {
  const wit = [...g.querySelectorAll<SVGGraphicsElement>('[fill]:not([stroke])')].filter((el) => {
    const fill = plain(el);
    return HEX.test(fill) && Math.min(...[1, 3, 5].map((i) => parseInt(fill.slice(i, i + 2), 16))) > 226 && el.tagName !== 'text' && !el.closest('.pic-side, .pic-ground, .pic-stil, .echt, clipPath, mask, defs');
  });
  const maat = wit.length ? (g.ownerSVGElement?.getBoundingClientRect().width ?? 0) / 120 : 0;
  if (!maat) return;
  const vlakken = [...g.querySelectorAll('[fill]')].filter((el) => HEX.test(plain(el)) && !el.closest('.pic-side, .pic-ground, clipPath, mask, defs')).map((el) => [el, el.getBoundingClientRect()] as const);
  for (const el of wit) {
    const r = el.getBoundingClientRect();
    if (Math.min(r.width, r.height) < 9 * maat || Math.max(r.width, r.height) < 14 * maat) continue;
    const eigen = vlakken.findIndex(([v]) => v === el);
    const rand = maat * 0.6;
    if (vlakken.slice(0, eigen).some(([, v]) => v.left <= r.left + rand && v.top <= r.top + rand && v.right >= r.right - rand && v.bottom >= r.bottom - rand)) continue;
    for (const [k, v] of [['stroke', '#9fadb6'], ['stroke-width', '1.7'], ['vector-effect', 'non-scaling-stroke'], ['paint-order', 'stroke'], ['stroke-linejoin', 'round']]) el.setAttribute(k!, v!);
  }
}

/** Colours of the back sheet in the older drawings, and of the white sheet in front of it. */
const RUG = new Set(['#d6dee3', '#cfd8de', '#8a96a0', '#9aa5ab']);
const INKT = new Set(['#9aa5ab', '#cfd8de']);
const getal = (el: Element, k: string): number => Number(el.getAttribute(k) ?? 0);
/** The same shape drawn again right in front of `el` (a drawing gives a thing its depth with a darker copy behind it). */
function voorkant(el: Element): Element | undefined {
  const next = el.nextElementSibling;
  const voor = next?.matches(`${el.tagName}[fill]`) ? next : [...(next?.querySelectorAll(`${el.tagName}[fill]`) ?? [])].find((r) => !r.closest('mask, clipPath, defs'));
  if (!voor || voor.hasAttribute('transform') || !/^(translate\([-\d. ]+\))?$/.test(el.getAttribute('transform') ?? '')) return undefined;
  if (el.tagName === 'path') return el.hasAttribute('transform') && el.getAttribute('d') === voor.getAttribute('d') ? voor : undefined;
  const ver = (k: string) => Math.abs(getal(el, k) - getal(voor, k));
  return ver('width') + ver('height') === 0 && ver('x') <= 4 && ver('y') <= 5 ? voor : undefined;
}
/** Puts the copy behind it this far to the side and down. */
function achterlangs(el: Element, voor: Element, dx: number, dy: number): void {
  if (el.tagName === 'path') return el.setAttribute('transform', `translate(${dx} ${dy})`);
  el.removeAttribute('transform');
  el.setAttribute('x', String(getal(voor, 'x') + dx));
  el.setAttribute('y', String(getal(voor, 'y') + dy));
}

/** A phone: a thin metal edge and the screen almost up to it. The drawings give it a thick dark frame. */
function toestel(g: SVGGElement): void {
  for (const voor of g.querySelectorAll('rect[fill="#3c4a56"]')) {
    const [w, h] = [getal(voor, 'width'), getal(voor, 'height')];
    if (voor.closest('.echt, mask, clipPath, defs') || Math.max(h / w, w / h) < 1.2 || Math.max(h / w, w / h) > 2.4 || Math.min(w, h) < 16 || getal(voor, 'rx') < 3.5 || getal(voor, 'rx') > Math.min(w, h) * 0.22) continue;
    // Inside a `Shade` it is drawn twice, with the shade over it
    const inShade = voor.previousElementSibling?.tagName === 'mask';
    const groep = inShade ? voor.parentElement! : voor;
    const scherm = groep.nextElementSibling;
    if (!scherm?.matches('rect[fill]') || getal(scherm, 'width') < w * 0.6 || getal(scherm, 'height') < h * 0.6) continue;
    const kort = Math.min(w, h);
    const [x, y, r] = [getal(voor, 'x'), getal(voor, 'y'), Math.min(kort * 0.15, getal(voor, 'rx') * 1.2)];
    const zet = (e: Element, m: Record<string, number | string>) => { for (const [k, v] of Object.entries(m)) e.setAttribute(k, String(v)); };
    const el = groep.previousElementSibling;
    if (el?.matches('rect[fill="#26313a"]') && voorkant(el) === voor) {
      zet(el, { fill: '#8a96a0', rx: r, 'data-dik': 3 });
      achterlangs(el, voor, 0.9, 0.5);
    }
    zet(voor, { 'data-dik': 3, 'data-kant': '#8a96a0', fill: '#12171c', rx: r, stroke: '#8a96a0', 'stroke-width': kort * 0.02 });
    zet(scherm, { x: x + kort * 0.05, y: y + kort * 0.05, width: w - kort * 0.1, height: h - kort * 0.1, rx: r * 0.72 });
    if (inShade) groep.querySelector(':scope > ellipse')?.remove();
  }
}

/**
 * Paper: a sheet has sharp corners and is thin, and what is printed on it reads as words, not as grey bars.
 * The drawings put a sheet as two rounded blocks above each other, with thick lines on it.
 */
function papier(g: SVGGElement): void {
  for (const el of g.querySelectorAll('rect[fill], path[fill]')) {
    const voor = voorkant(el);
    // Steel all the way through is the side of a thing (a boiler), half see-through the shadow of a sheet
    if (!voor || !RUG.has(plain(el)) || (plain(el) === '#8a96a0' && !el.hasAttribute('opacity') && !el.hasAttribute('data-dik')) || !isPapier(plain(voor)) || el.closest('.echt, .pic-ground')) continue;
    if (el.tagName === 'rect') {
      if (getal(el, 'height') < 13 || getal(el, 'width') < 13 || getal(voor, 'rx') > 6.5) continue;
      for (const r of [el, voor]) r.setAttribute('rx', '.8');
    }
    achterlangs(el, voor, 0.8, 1.1);
    el.setAttribute('fill', '#b9c3ca');
    el.setAttribute('data-dik', '.9');
    el.removeAttribute('opacity');
  }
  let regel = 0;
  for (const el of g.querySelectorAll('path[stroke]')) {
    const d = el.getAttribute('d') ?? '';
    const dik = getal(el, 'stroke-width');
    if (!INKT.has(plain(el, 'stroke')) || dik < 1.2 || dik > 3.4 || el.hasAttribute('stroke-dasharray') || el.closest('.echt') || !/^(M[-\d.]+ [-\d.]+[Hh][-\d.]+)+$/.test(d)) continue;
    // Each line gets its own row of words; a line right across the drawing is the floor or an edge
    const delen = d.match(/M[^M]+/g)!;
    if (delen.some((deel) => Number(/H([-\d.]+)/.exec(deel)?.[1] ?? 0) - Number(/M([-\d.]+)/.exec(deel)![1]) > 82)) continue;
    delen.forEach((deel, i) => {
      const lijn = i ? (el.cloneNode() as SVGElement) : el;
      lijn.setAttribute('d', deel);
      for (const [k, v] of [['stroke', '#6f7c86'], ['stroke-width', (dik * 0.6).toFixed(2)], ['stroke-linecap', 'butt'], ['stroke-dasharray', '6.2 1.3 3.4 1.3 8 1.3 2.2 1.3 5 1.3'], ['stroke-dashoffset', String((regel++ * 7.3) % 31)]]) lijn.setAttribute(k, v);
      if (i) el.parentNode!.insertBefore(lijn, el);
    });
  }
}

zetMeer((g, slab) => {
  papier(g);
  toestel(g);
  if (slab) addDepth(g, slab);
  for (const el of g.querySelectorAll<SVGGraphicsElement>('[fill]')) {
    if (el.closest('.pic-side, .echt, clipPath, mask, defs')) continue;
    const grond = el.closest('.pic-ground');
    const fill = plain(el);
    if (el.tagName === 'ellipse' && (grond || (fill === '#000000' && Number(el.getAttribute('opacity')) <= 0.2))) {
      if (!HEX.test(fill)) continue;
      // The shadow on the ground
      el.setAttribute('fill', soft('#10131c'));
      el.setAttribute('opacity', String(Math.min(0.62, Number(el.getAttribute('opacity') ?? 0.14) * 3.6)));
      for (const [k, f] of [['rx', 1.16], ['ry', 1.5]] as const) el.setAttribute(k, String(Number(el.getAttribute(k)) * f));
      continue;
    }
    if (grond || !HEX.test(fill)) continue;
    if (el.tagName === 'ellipse' && el.getAttribute('mask')?.startsWith('url(#pm-')) {
      // `Shade` of the kit: it melts into the light
      el.setAttribute('fill', maak(`schaduw-${fill.slice(1)}`, 'radialGradient', {}, stops([[0, toward(fill, DONKER, 0.12)], [0.5, fill, 0.92], [0.78, fill, 0.42], [1, fill, 0]])));
      for (const [k, f] of [['rx', 1.32], ['ry', 1.18]] as const) el.setAttribute(k, String(Number(el.getAttribute(k)) * f));
      continue;
    }
    if (METAAL.has(fill)) el.setAttribute('fill', metaal(fill));
    else if (fill === '#c9a23a') el.setAttribute('fill', messing(fill));
    else if (HOUT.has(fill) && !el.closest('.pic-glad')) {
      let box: DOMRect | undefined;
      try { box = el.getBBox(); } catch { /* not on the page */ }
      if (box && Math.max(box.width, box.height) > 14 && Math.min(box.width, box.height) > 2.4) {
        const lijn = el.cloneNode() as SVGElement;
        lijn.setAttribute('fill', nerf(box.height > box.width * 1.3));
        lijn.removeAttribute('stroke');
        lijn.setAttribute('class', 'pic-side pic-fine');
        el.after(lijn);
      }
    }
  }
  witteRand(g);
});
