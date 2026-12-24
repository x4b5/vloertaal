import type { JSX } from 'react';
import { teken, tint } from './teken';

const plassen: Record<string, () => JSX.Element> = {};
/** Thick wet paint in one colour, as it lies when it is poured: the picture of a colour word. */
export function Verfplas({ kleur }: { kleur: string }) {
  plassen[kleur] ??= teken(`verf${kleur.slice(1)}`, (p) => {
    const d = 'M455 246C457 267 438 296 420 313C401 330 368 336 344 348C320 360 303 379 278 385C253 390 220 388 195 382C170 376 149 361 128 348C108 335 84 323 71 306C58 289 56 267 52 246C48 225 40 199 47 177C55 156 72 125 97 115C122 105 168 115 197 117C226 120 246 127 271 132C295 136 320 136 343 145C366 153 388 167 406 184C425 201 453 225 455 246Z';
    p.grond(246, 300, 214, 116, 0.3);
    p.p(d, tint(kleur, -0.5), { t: 'translate(4 12)' });
    p.v(d, p.lin(120, 80, 380, 400, [0, tint(kleur, 0.2)], [0.4, kleur], [1, tint(kleur, -0.25)]), () => {
      // The thick edge: lighter where it catches the light, darker where it turns away
      p.l(d, tint(kleur, 0.55), 12, { t: 'translate(9 11)', o: 0.4 });
      p.l(d, tint(kleur, -0.5), 18, { t: 'translate(-7 -9)', o: 0.3 });
      p.gloed(214, 196, 130, 84, tint(kleur, 0.6), 0.45, 'rotate(-18 214 196)');
      p.gloed(330, 310, 110, 60, tint(kleur, -0.5), 0.3, 'rotate(-18 330 310)');
    });
    p.gloed(150, 186, 58, 17, '#ffffff', 0.85, 'rotate(-28 150 186)').gloed(268, 146, 44, 9, '#ffffff', 0.7, 'rotate(4 268 146)');
    p.p('M420 372C436 364 452 376 446 392C438 406 416 402 414 388C413 380 415 375 420 372Z', p.vol(kleur, 414, 366, 448, 404)).e(426, 380, 4, 3, '#ffffff', { o: 0.7 });
    p.p('M60 150C48 146 42 130 52 122C64 116 78 126 74 140C72 148 66 152 60 150Z', p.vol(kleur, 46, 118, 76, 152)).e(57, 129, 3.4, 2.6, '#ffffff', { o: 0.7 });
  });
  return plassen[kleur]();
}
