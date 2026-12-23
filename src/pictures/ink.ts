import { SKIN } from './kit';

/**
 * The colours of "Inkt en kleur" (src/lib/inkStyle.ts), for every picture but the safety signs: the drawing itself
 * stays as it is, and its colours are turned a step toward the app's sand when it comes on screen.
 * If the style goes to every picture, these become the colours of PAL (kit.tsx) and this file goes.
 */
const KEEP = new Set(Object.values(SKIN).flat());

/** A colour a little less loud and a little warmer. Skin and white stay as they are. */
export function warm(hex: string): string {
  if (!/^#[0-9a-f]{6}$/i.test(hex) || KEEP.has(hex.toLowerCase())) return hex;
  const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const light = 0.3 * rgb[0] + 0.59 * rgb[1] + 0.11 * rgb[2];
  const paper = [1, 0.965, 0.9];
  const lift = light < 0.3 ? [0.035, 0.02, 0] : [0, 0, 0];
  const out = rgb.map((c, i) => (light + (c - light) * 0.8) * paper[i] + lift[i]);
  return `#${out.map((c) => Math.max(0, Math.min(255, Math.round(c * 255))).toString(16).padStart(2, '0')).join('')}`;
}

/** Warms the colours of a drawing on screen, once (a ref on the picture's own group). */
export function warmDrawing(g: SVGGElement | null): void {
  if (!g || g.dataset.warm) return;
  g.dataset.warm = '1';
  for (const el of g.querySelectorAll('[fill], [stroke]')) {
    for (const name of ['fill', 'stroke']) {
      const v = el.getAttribute(name);
      if (v) el.setAttribute(name, warm(v));
    }
  }
}
