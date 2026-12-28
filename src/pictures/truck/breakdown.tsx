import { alarmgloed } from '../echt/zeventiende';
import { autoWeg } from '../echt/achterkant';
import { vluchtstrook } from '../echt/slotronde2';
import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';
import { Bust } from '../bust';
import { takelwagen } from '../echt/machines';
import { Rook } from '../echt/rook';
import { pechTruck } from '../echt/schuur';
import { Knippert } from '../stroomt';

/**
 * "Pech onderweg" (l.truckbreakdown, u.truck, 19 December 2026). Six pictures that stand side by side
 * in a choice, each with its own main shape: the lorry of "de vrachtwagen" with its cab tipped
 * forward and smoke from the engine, Bram worried beside it (de pech); the back of a trailer with
 * both orange lights flashing (de alarmlichten); a motorway from behind with the narrow lane on the
 * right lit yellow (de vluchtstrook); the steel W-beam on its posts by the road (de vangrail); the red
 * triangle on its legs on the asphalt (de gevarendriehoek, not the yellow sign of "pas op"); the
 * yellow tow truck with its boom and hook (de takelwagen).
 */

export default {
  // "de pech": the breakdown — the lorry of "de vrachtwagen" stands still with its red cab tipped
  // forward, grey smoke rising from the bare engine; Bram, the driver, worried beside it.
  'w.pech': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(-10 -2) scale(.86)">{pechTruck()}</g>
      {/* The smoke out of the front */}
      <Rook x={78} y={62} h={56} />
      <Bust who="bram" x={26} y={127} scale={0.62} emotion="worried" bold />
    </g>
  ),

  // "de alarmlichten": the hazard lights — a car seen from behind; both orange indicator lights
  // are on, rays round each.
  'w.alarmlichten': () => (
    <g>
      {autoWeg()}
      <Knippert>{alarmgloed()}</Knippert>
    </g>
  ),

  // "de vluchtstrook": the hard shoulder — a motorway seen from behind, running away to the top: two
  // lanes with a dashed line between them, then the solid line, and right of it the narrow emergency
  // lane, where a car with a breakdown stands.
  'w.vluchtstrook': () => <g>{vluchtstrook()}<g transform="translate(76 65) scale(.33)">{autoWeg()}</g></g>,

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
  'w.takelwagen': takelwagen,
} as Record<string, () => JSX.Element>;
