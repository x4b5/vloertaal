import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';
import { Bust } from '../bust';

/**
 * "Pech onderweg" (l.truckbreakdown, u.truck, 19 December 2026). Six pictures that stand side by side
 * in a choice, each with its own main shape: the lorry of "de vrachtwagen" with its cab tipped
 * forward and smoke from the engine, Bram worried beside it (de pech); the back of a trailer with
 * both orange lights flashing (de alarmlichten); a motorway from behind with the narrow lane on the
 * right lit yellow (de vluchtstrook); the steel W-beam on its posts by the road (de vangrail); the red
 * triangle on its legs on the asphalt (de gevarendriehoek, not the yellow sign of "pas op"); the
 * yellow tow truck with its boom and hook (de takelwagen).
 */

const TINT = '#e3f5ff';

/** A wheel seen from the side (the wheel of "de vrachtwagen"). */
function Wheel({ cx, cy, r = 10 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={PAL.tyre} />
      <circle cx={cx} cy={cy} r={r * 0.5} fill={PAL.mist} />
      <circle cx={cx} cy={cy} r={r * 0.2} fill={PAL.steel} />
    </g>
  );
}

/** Rays round a lit light at (x, y): `n` short strokes between the angles a0 and a1 (degrees). */
function Rays({ x, y, a0, a1, n = 4, r0 = 9, len = 8 }: { x: number; y: number; a0: number; a1: number; n?: number; r0?: number; len?: number }) {
  const d = Array.from({ length: n }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / (n - 1)) * Math.PI) / 180;
    const c = Math.cos(a);
    const s = Math.sin(a);
    return `M${(x + c * r0).toFixed(1)} ${(y + s * r0).toFixed(1)}L${(x + c * (r0 + len)).toFixed(1)} ${(y + s * (r0 + len)).toFixed(1)}`;
  }).join('');
  return <path d={d} stroke={PAL.orange} strokeWidth="3.6" strokeLinecap="round" />;
}

export default {
  // "de pech": the breakdown — the lorry of "de vrachtwagen" stands still with its red cab tipped
  // forward, grey smoke rising from the bare engine; Bram, the driver, worried beside it.
  'w.pech': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={66} cy={104} rx={48} ry={3.5} />
      <g transform="translate(22 24) scale(0.78)">
        <rect x="8" y="82" width="104" height="7" rx="1.5" fill={PAL.slate} />
        <Shade color={PAL.steel} opacity={0.5} at={[40, 92, 50, 16]}>
          <rect x="6" y="26" width="70" height="58" rx="2" fill={PAL.mist} />
        </Shade>
        <rect x="6" y="58" width="70" height="8" fill={PAL.sky} />
        <rect x="6" y="63.5" width="70" height="2.5" fill={PAL.skyShade} />
        {/* The bare engine where the cab stood */}
        <rect x="82" y="58" width="24" height="26" rx="1.5" fill={PAL.slateDark} />
        <rect x="86" y="62" width="14" height="8" rx="1" fill={PAL.steel} />
        <path d="M86 76H102" stroke={PAL.steelDark} strokeWidth="2.4" />
        {/* The cab, tipped forward about its front edge */}
        <g transform="rotate(30 112 86)">
          <Shade color={PAL.redShade} opacity={1} at={[114, 70, 12, 30]}>
            <path d="M80 86V46Q80 40 86 40H97Q102 40 104 45L112 62V86Z" fill={PAL.red} />
          </Shade>
          <path d="M86 46H96L103 62H86Z" fill={TINT} stroke={TINT} strokeWidth="2" />
        </g>
        <Wheel cx={22} cy={92} />
        <Wheel cx={44} cy={92} />
        <Wheel cx={95} cy={92} />
      </g>
      {/* The smoke */}
      <g fill={PAL.steel} opacity=".85">
        <circle cx="94" cy="62" r="5" />
        <circle cx="90" cy="50" r="7" />
        <circle cx="97" cy="36" r="8.5" />
        <circle cx="88" cy="22" r="9" />
      </g>
      <Bust who="bram" x={32.8} y={124.8} scale={0.65} emotion="worried" bold />
    </g>
  ),

  // "de alarmlichten": the hazard lights — the back of a lorry's trailer, doors shut; both orange
  // indicator lights low on the corners are on, rays round each.
  'w.alarmlichten': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={44} ry={3.5} />
      <rect x="24" y="86" width="15" height="18" rx="2" fill={PAL.tyre} />
      <rect x="81" y="86" width="15" height="18" rx="2" fill={PAL.tyre} />
      {/* The doors */}
      <Shade color={PAL.paperShade} opacity={1} at={[104, 50, 12, 50]}>
        <rect x="20" y="14" width="80" height="72" rx="2" fill={PAL.paper} />
      </Shade>
      <path d="M60 16V84" stroke={PAL.steel} strokeWidth="2" />
      <path d="M33 18V70M47 18V70M73 18V70M87 18V70" stroke={PAL.steel} strokeWidth="2.6" />
      <path d="M44 46H50M70 46H76" stroke={PAL.steelDark} strokeWidth="3" />
      <Shine d="M26 20V40" opacity={0.7} width={3} />
      {/* The bumper and the light clusters */}
      <rect x="16" y="84" width="88" height="7" rx="1.5" fill={PAL.slate} />
      <rect x="20" y="72" width="22" height="11" rx="1.5" fill={PAL.slateDark} />
      <rect x="78" y="72" width="22" height="11" rx="1.5" fill={PAL.slateDark} />
      <rect x="32" y="74" width="8" height="7" rx="1" fill={PAL.redShade} />
      <rect x="80" y="74" width="8" height="7" rx="1" fill={PAL.redShade} />
      {/* The lit indicators */}
      <rect x="22" y="74" width="9" height="7" rx="1" fill={PAL.orange} />
      <rect x="89" y="74" width="9" height="7" rx="1" fill={PAL.orange} />
      <rect x="24" y="75.5" width="5" height="3" rx="1" fill={PAL.yellowShine} />
      <rect x="91" y="75.5" width="5" height="3" rx="1" fill={PAL.yellowShine} />
      <Rays x={26.5} y={77.5} a0={135} a1={225} />
      <Rays x={93.5} y={77.5} a0={-45} a1={45} />
    </g>
  ),

  // "de vluchtstrook": the hard shoulder — a motorway seen from behind, running away to the top: two
  // lanes with a dashed line between them, then the solid line, and right of it the narrow emergency
  // lane, lit yellow.
  'w.vluchtstrook': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <rect x="6" y="12" width="108" height="96" rx="2" fill={PAL.green} />
      <path d="M6 108L46 12H74L114 108Z" fill={PAL.steelDark} />
      {/* The hard shoulder */}
      <path d="M87.5 108L66.9 12H74L114 108Z" fill={PAL.yellow} opacity=".9" />
      {/* The lines */}
      <path d="M12 108L47.6 12" stroke={PAL.white} strokeWidth="2.4" />
      <path d="M46 108L56.4 12" stroke={PAL.white} strokeWidth="2.6" strokeDasharray="10 9" strokeLinecap="butt" />
      <path d="M84 108L66.2 12" stroke={PAL.white} strokeWidth="4" />
      <path d="M108.4 108L73.4 12" stroke={PAL.white} strokeWidth="2" opacity=".8" />
    </g>
  ),

  // "de vangrail": the guardrail — a grey steel crash barrier running away along the edge of the road:
  // its W profile (two ridges, a groove between) shows at the near end, the beam bolted to posts with
  // small yellow reflectors, the grass verge and the asphalt with its edge line in front.
  'w.vangrail': () => {
    /** A point on the barrier: t from the near end (0) to the far end (1), v the height off its centre line (near units). */
    const at = (t: number, v: number): [number, number] => {
      const k = 1 - 0.68 * t;
      return [10 + 102 * t, 26 + (30 + v) * k];
    };
    const p = ([x, y]: [number, number]) => `${x.toFixed(1)} ${y.toFixed(1)}`;
    const band = (v0: number, v1: number) => `M${p(at(0, v0))}L${p(at(1, v0))}L${p(at(1, v1))}L${p(at(0, v1))}Z`;
    const posts = [0.12, 0.42, 0.66, 0.86];
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* The verge and the road */}
        <path d={`M6 ${at(0, 28)[1]}L114 ${at(1, 28)[1]}V${at(1, 46)[1]}L6 ${at(0, 46)[1]}Z`} fill={PAL.green} />
        <path d={`M6 ${at(0, 46)[1]}L114 ${at(1, 46)[1]}V112H6Z`} fill={PAL.steelDark} />
        <path d={`M6 ${at(0, 52)[1]}L114 ${at(1, 52)[1]}`} stroke={PAL.white} strokeWidth="3" />
        {/* The posts, behind the beam */}
        {posts.map((t) => {
          const [x0, y0] = at(t, 0);
          const [, y1] = at(t, 36);
          const w = 9 * (1 - 0.68 * t);
          return (
            <g key={t}>
              <rect x={x0 - w / 2} y={y0} width={w} height={y1 - y0} fill={PAL.steel} />
              <rect x={x0 + w * 0.1} y={y0} width={w * 0.4} height={y1 - y0} fill={PAL.steelDark} />
              <rect x={x0 - w * 0.3} y={at(t, 22)[1]} width={w * 0.6} height={w * 0.7} rx="1" fill={PAL.yellow} />
            </g>
          );
        })}
        {/* The beam: top ridge, groove, bottom ridge */}
        <path d={band(-15, -6)} fill={PAL.silver} />
        <path d={band(-6, -2)} fill={PAL.silverShade} />
        <path d={band(-2, 2)} fill={PAL.steel} />
        <path d={band(2, 10)} fill={PAL.silver} />
        <path d={band(10, 15)} fill={PAL.silverShade} />
        <path d={band(15, 16.5)} fill={PAL.steelDark} />
        {posts.map((t) => {
          const [x, y] = at(t, 0);
          return <circle key={t} cx={x} cy={y} r={2 * (1 - 0.68 * t)} fill={PAL.steelDark} />;
        })}
        {/* The cut end: the W profile */}
        <path d="M10 35L5.5 42.5L9.5 50L5.5 57.5L10 66.5H13.5L9.5 57.5L13.5 50L9.5 42.5L13.5 35Z" fill={PAL.steelDark} transform="translate(0 6)" />
        <Shine d="M20 44L46 39.5" opacity={0.8} width={2.6} />
      </g>
    );
  },

  // "de gevarendriehoek": the warning triangle — the red reflective triangle with its orange inner
  // band and open middle, standing on its thin steel legs on the asphalt.
  'w.gevarendriehoek': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <rect x="6" y="94" width="108" height="16" rx="1.5" fill={PAL.steelDark} />
      <path d="M6 100H114" stroke={PAL.white} strokeWidth="2.4" strokeDasharray="12 10" strokeLinecap="butt" />
      <ellipse cx="60" cy="100" rx="38" ry="3" fill="#000" opacity=".25" />
      {/* The legs */}
      <path d="M38 86L26 100M82 86L94 100M60 88V98" stroke={PAL.steel} strokeWidth="3" />
      <path d="M20 100H32M88 100H100" stroke={PAL.steel} strokeWidth="3" />
      {/* The triangle: red outer band, orange inner band, open middle */}
      <Shade color={PAL.redShade} opacity={1} at={[106, 60, 24, 50]}>
        <path d="M60 14L106 88H14ZM60 42L82 78H38Z" fill={PAL.red} stroke={PAL.red} strokeWidth="4" fillRule="evenodd" />
      </Shade>
      <path d="M60 30L92 82H28ZM60 42L82 78H38Z" fill={PAL.orange} stroke={PAL.orange} strokeWidth="2" fillRule="evenodd" />
      <Shine d="M54 28L38 54" opacity={0.6} width={3} />
    </g>
  ),

  // "de takelwagen": the tow truck — a heavy yellow truck, nose to the left, an amber light bar on the
  // cab; behind it the crane boom goes up to the back, its cable and hook hanging from the tip.
  'w.takelwagen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={52} ry={3.5} />
      {/* The boom, its ram, the cable and the hook */}
      <path d="M62 70L96 24" stroke={PAL.slate} strokeWidth="8" />
      <path d="M92 30L104 14" stroke={PAL.steel} strokeWidth="5.4" />
      <path d="M78 76L84 50" stroke={PAL.steel} strokeWidth="4" />
      <path d="M104 14V54" stroke={PAL.steelDark} strokeWidth="2" />
      <rect x="100" y="52" width="8" height="7" rx="1.5" fill={PAL.slate} />
      <path d="M104 59V66A5 5 0 1 1 96 68" fill="none" stroke={PAL.steelDark} strokeWidth="3.4" />
      {/* Chassis, body and the lift at the back */}
      <rect x="10" y="78" width="96" height="8" rx="1.5" fill={PAL.slate} />
      <Shade color={PAL.yellowShade} opacity={1} at={[100, 72, 10, 16]}>
        <rect x="48" y="64" width="50" height="16" rx="1.5" fill={PAL.yellow} />
      </Shade>
      <path d="M52 70H74" stroke={PAL.yellowShade} strokeWidth="2" />
      <path d="M98 82H110" stroke={PAL.slate} strokeWidth="5" />
      <rect x="106" y="76" width="5" height="10" rx="1" fill={PAL.yellow} />
      {/* The cab */}
      <Shade color={PAL.yellowShade} opacity={1} at={[48, 64, 6, 30]}>
        <path d="M10 82V58L18 42Q20 38 25 38H40Q45 38 45 43V82Z" fill={PAL.yellow} />
      </Shade>
      <path d="M19 44L13 58H39V44Z" fill={TINT} stroke={TINT} strokeWidth="2" />
      <rect x="10" y="66" width="6" height="6" rx="1" fill={PAL.yellowLight} />
      <rect x="23" y="32" width="18" height="6" rx="1.5" fill={PAL.orange} />
      <rect x="23" y="35.5" width="18" height="2.5" fill={PAL.orangeShade} />
      <Shine d="M24 42H36" color={PAL.yellowShine} opacity={0.8} width={2.6} />
      <Wheel cx={26} cy={92} />
      <Wheel cx={74} cy={92} />
      <Wheel cx={92} cy={92} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
