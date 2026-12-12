import { createElement } from 'react';
import { pictures } from '../pictures';

/**
 * Comparison sheet "meer diepte" (12 December 2026, the owner: "aantrekkelijker, iets met 3d
 * effect?"): the same word pictures in three variants, big on the white card, and at 48 px on the
 * light and the dark card. A now; B soft depth (every colour area a little rounded, light from the
 * top left, a soft spot behind); C a stronger 3D look (deeper relief, a gloss, a drop shadow).
 * B and C are SVG filters over the existing drawings: a sketch of the direction, not the final
 * drawing work. /?shot=diepte (&ids=w.helm,w.doos to choose the pictures).
 */
const DEFAULT_IDS = ['w.helm', 'w.handschoenen', 'w.hesje', 'w.heftruck', 'w.tillen', 'w.doos', 'w.leidinggevende', 'w.aanwijzen', 'w.ladder'];

type Variant = 'A' | 'B' | 'C';
const LABEL: Record<Variant, string> = { A: 'A · nu', B: 'B · zachte diepte', C: 'C · sterker 3D' };

function Filters() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden>
      <defs>
        {/* B: the height map is the silhouette (soft round edge) plus a little of the colour
            areas' lightness (so a helmet on a head, a sleeve on a vest get their own edge). */}
        <filter id="depth-B" x="-10%" y="-10%" width="120%" height="125%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="edge" />
          <feColorMatrix in="SourceGraphic" type="luminanceToAlpha" result="lum" />
          <feGaussianBlur in="lum" stdDeviation="1.4" result="lumB" />
          <feComposite in="edge" in2="lumB" operator="arithmetic" k2="0.75" k3="0.25" result="bump" />
          <feDiffuseLighting in="bump" surfaceScale="2.6" diffuseConstant="1" lightingColor="#fff" result="light">
            <feDistantLight azimuth="225" elevation="55" />
          </feDiffuseLighting>
          <feComposite in="SourceGraphic" in2="light" operator="arithmetic" k1="1.22" result="lit" />
          <feComposite in="lit" in2="SourceAlpha" operator="in" result="shape" />
          <feDropShadow in="shape" dx="0" dy="1.6" stdDeviation="1.3" floodColor="#3a2a18" floodOpacity="0.2" />
        </filter>
        {/* C: deeper relief, a specular gloss from the top left and a clear drop shadow. */}
        <filter id="depth-C" x="-12%" y="-12%" width="124%" height="130%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3.4" result="edge" />
          <feColorMatrix in="SourceGraphic" type="luminanceToAlpha" result="lum" />
          <feGaussianBlur in="lum" stdDeviation="3.2" result="lumB" />
          <feComposite in="edge" in2="lumB" operator="arithmetic" k2="0.82" k3="0.18" result="bump" />
          <feDiffuseLighting in="bump" surfaceScale="5" diffuseConstant="1" lightingColor="#fff" result="light">
            <feDistantLight azimuth="225" elevation="50" />
          </feDiffuseLighting>
          <feSpecularLighting in="bump" surfaceScale="5" specularConstant="0.7" specularExponent="22" lightingColor="#fff" result="spec">
            <feDistantLight azimuth="225" elevation="50" />
          </feSpecularLighting>
          <feComposite in="SourceGraphic" in2="light" operator="arithmetic" k1="1.3" result="lit" />
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn" />
          <feComposite in="lit" in2="specIn" operator="arithmetic" k2="1" k3="0.55" result="glossy" />
          <feComposite in="glossy" in2="SourceAlpha" operator="in" result="shape" />
          <feDropShadow in="shape" dx="1.2" dy="3.2" stdDeviation="2.4" floodColor="#2a1c0e" floodOpacity="0.3" />
        </filter>
        <radialGradient id="depth-spot" cx="50%" cy="46%" r="50%">
          <stop offset="0" stopColor="#f2e3c9" stopOpacity="0.95" />
          <stop offset="0.72" stopColor="#f2e3c9" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f2e3c9" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="depth-spot-dark" cx="50%" cy="46%" r="50%">
          <stop offset="0" stopColor="#fff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function Pic({ id, v, size, dark = false }: { id: string; v: Variant; size: number; dark?: boolean }) {
  const draw = pictures[id];
  if (!draw) return <span style={{ width: size, height: size, display: 'inline-block' }}>{id}?</span>;
  return (
    <svg className={`word-pic${size <= 64 ? ' word-pic-small' : ''}`} viewBox="0 0 120 120" width={size} height={size} aria-hidden>
      {/* The soft spot behind the subject (B and C), lighter than the card. */}
      {v !== 'A' && <ellipse cx="60" cy="58" rx="58" ry="56" fill={`url(#${dark ? 'depth-spot-dark' : 'depth-spot'})`} />}
      <g filter={v === 'A' ? undefined : `url(#depth-${v})`}>{createElement(draw)}</g>
    </svg>
  );
}

const card = (dark: boolean) => ({
  background: dark ? '#1f2b33' : '#f5ecdd', borderRadius: 18, padding: 10, display: 'inline-flex',
  boxShadow: dark ? 'none' : 'inset 0 0 0 2px #e4d7c3',
});

export function DepthShot({ q }: { q: URLSearchParams }) {
  const ids = q.get('ids')?.split(',') ?? DEFAULT_IDS;
  const variants: Variant[] = ['A', 'B', 'C'];
  return (
    <div style={{ padding: 20, fontFamily: 'inherit', background: '#ede0cc', width: 1080, boxSizing: 'content-box' }}>
      <Filters />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, maxWidth: 1080 }}>
        {variants.map((v) => <h2 key={v} style={{ margin: '0 0 4px', fontSize: 22 }}>{LABEL[v]}</h2>)}
        {ids.flatMap((id) => variants.map((v) => (
          <div key={id + v} style={{ display: 'flex', alignItems: 'flex-end', gap: 10, padding: 10, borderRadius: 18, background: '#fffdf8', boxShadow: '0 1px 0 #d8c9b2' }}>
            <Pic id={id} v={v} size={170} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={card(false)}><Pic id={id} v={v} size={48} /></span>
              <span style={card(true)}><Pic id={id} v={v} size={48} dark /></span>
            </div>
          </div>
        )))}
      </div>
    </div>
  );
}
