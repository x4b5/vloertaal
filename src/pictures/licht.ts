import { SKIN } from './kit';
import type { Plaat } from './platen';

/**
 * "Echt licht" (the owner, 24 December 2026: "maak alle tekeningen iets realistischer, zodat de gebruiker ze
 * makkelijker herkent en het er volwassener uitziet"): light from the top left on every picture. The
 * drawings keep their flat colours in the code; when one comes on screen, each plain fill becomes a soft
 * run from a little lighter to a little darker, so a shape gets volume. One set of gradients for the
 * whole page, made as the colours come by. Drawings made in this style (src/pictures/echt) bring their
 * own light and are left alone, and so are the safety signs (./borden.ts).
 */
const NS = 'http://www.w3.org/2000/svg';
const skins = new Set(Object.values(SKIN).flat());

const rgb = (hex: string): number[] => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const toward = (hex: string, to: number[], k: number): string =>
  `#${rgb(hex).map((c, i) => Math.round(c + (to[i] - c) * k).toString(16).padStart(2, '0')).join('')}`;

/** The light side, the colour itself and the shade side. White shades further, or it is lost on the white card. */
export function lit(hex: string): [string, string, string] {
  const [r, g, b] = rgb(hex);
  const bright = (0.3 * r + 0.59 * g + 0.11 * b) / 255;
  const [up, down] = skins.has(hex) ? [0.16, 0.16] : bright > 0.8 ? [0.5, 0.18] : [0.24, 0.27];
  return [toward(hex, [255, 250, 235], up), hex, toward(hex, [20, 22, 45], down)];
}

let defs: SVGDefsElement | undefined;
const made = new Set<string>();

/** The one hidden svg that holds every gradient. */
function holder(): SVGDefsElement {
  if (!defs) {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('aria-hidden', 'true');
    // Not display: none, or some browsers leave the gradients out.
    svg.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden');
    defs = document.createElementNS(NS, 'defs');
    svg.appendChild(defs);
    document.body.appendChild(svg);
  }
  return defs;
}

/** A spot of this colour that fades out to its edge: the fill of a soft light or shade. */
export function soft(hex: string): string {
  const id = `gloed-${hex.slice(1)}`;
  if (!made.has(id) && typeof document !== 'undefined') {
    const run = document.createElementNS(NS, 'radialGradient');
    run.id = id;
    for (const [offset, opacity] of [['0', '1'], ['.5', '.55'], ['1', '0']]) {
      const stop = document.createElementNS(NS, 'stop');
      stop.setAttribute('offset', offset);
      stop.setAttribute('stop-color', hex);
      stop.setAttribute('stop-opacity', opacity);
      run.appendChild(stop);
    }
    holder().appendChild(run);
    made.add(id);
  }
  return `url(#${id})`;
}

/** `stil`: without the light at its top, for a sleeve that lies against a body in the same light (or the shoulder is a ball). */
function gradient(hex: string, stil = false): string {
  const id = `licht-${stil ? 'stil-' : ''}${hex.slice(1)}`;
  if (made.has(id)) return id;
  const run = document.createElementNS(NS, 'linearGradient');
  run.id = id;
  for (const [k, v] of [['x1', '.2'], ['y1', '0'], ['x2', '.75'], ['y2', '1']]) run.setAttribute(k, v);
  lit(hex).forEach((kleur, i) => {
    const c = stil && !i ? toward(hex, [255, 250, 235], 0.1) : kleur;
    const stop = document.createElementNS(NS, 'stop');
    stop.setAttribute('offset', ['0', '.45', '1'][i]);
    stop.setAttribute('stop-color', c);
    run.appendChild(stop);
  });
  holder().appendChild(run);
  made.add(id);
  return id;
}

const HEX = /^#[0-9a-f]{6}$/;
const plain = (el: Element, what = 'fill'): string => (el.getAttribute(what) ?? '').toLowerCase().replace(/^#(.)(.)(.)$/, '#$1$1$2$2$3$3');

/** How many steps of depth a slab gets: a sheet of paper is thin, a phone thicker, a cupboard deep. */
const steps = (hex: string, diep: boolean): number => (diep ? 13 : rgb(hex).reduce((a, b) => a + b) > 650 ? 3 : 7);

/**
 * How a slab stands: turned a little away from us, seen from above. Its side comes on the right
 * (`addDepth`), so the drawing is made a little narrower to stay on the card.
 */
export const turned = ({ diep }: Plaat): string => (diep ? 'matrix(.83 .1 0 .92 5 -1)' : 'matrix(.88 .1 0 .95 5 -3.5)');

/** The side of the slab: its own shape, step by step further back, in its shade colour. */
function addDepth(g: SVGGElement, { n, dx, dy, diep }: Plaat): void {
  const slab = g.querySelectorAll('[fill]')[n];
  const hex = slab && plain(slab);
  if (!hex || !HEX.test(hex)) return;
  const count = steps(hex, diep);
  const own = slab.getAttribute('transform') ?? '';
  for (let i = count; i > 0; i--) {
    const side = slab.cloneNode() as SVGElement;
    side.setAttribute('fill', toward(hex, [16, 18, 38], count === 3 ? 0.24 : i === count ? 0.5 : 0.4));
    side.removeAttribute('stroke');
    side.setAttribute('transform', `${own} translate(${(i * dx).toFixed(2)} ${(i * dy).toFixed(2)})`);
    side.setAttribute('class', 'pic-side');
    slab.parentNode!.insertBefore(side, slab);
  }
}

/** Puts the light on a drawing on screen, once (a ref on the picture's own group). */
export function lightDrawing(g: SVGGElement | null, slab?: Plaat): void {
  if (!g || g.dataset.licht) return;
  g.dataset.licht = '1';
  if (slab) addDepth(g, slab);
  // A line round a shape in the shape's own colour only makes it rounder: it gets the same light.
  for (const el of g.querySelectorAll('[stroke]')) {
    const line = plain(el, 'stroke');
    const shape = el.closest('[fill]');
    if (HEX.test(line) && shape && plain(shape) === line && !el.closest('.pic-side, .echt')) el.setAttribute('stroke', `url(#${gradient(line)})`);
  }
  for (const el of g.querySelectorAll('[fill]')) {
    const fill = plain(el);
    if (HEX.test(fill) && !el.closest('.pic-side, .pic-ground, .echt, clipPath, mask')) el.setAttribute('fill', `url(#${gradient(fill, el.classList.contains('pic-stil'))})`);
  }
}
