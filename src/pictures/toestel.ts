import { achterlangs, getal, later, voorkant } from './stof';

/** A phone: a thin metal edge and the screen almost up to it. The drawings give it a thick dark frame. */
later.push((g) => {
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
});
