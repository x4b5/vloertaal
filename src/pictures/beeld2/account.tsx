import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

const TINT = '#e3f5ff';

/** "Writing" in a rounded, joined script: a wavy line from (x, y), `w` long (no letters). */
const script = (x: number, y: number, w: number) => {
  const n = Math.max(2, Math.round(w / 7));
  const step = w / n;
  let d = `M${x} ${y}`;
  for (let i = 0; i < n; i++) d += `q${(step / 2).toFixed(1)} ${i % 2 ? 4 : -4} ${step.toFixed(1)} 0`;
  return d;
};

/** The yellow glow of "what is meant" (groupAbstract, docs/tekenstijl.md "Abstracte woorden in families"). */
const glow = (cx: number, cy: number, rx: number, ry: number) => <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={PAL.yellowLight} opacity=".85" />;

/** Your account: the purple avatar circle of "inloggen" (group23), centred on (x, y), radius r. */
function Avatar({ x, y, r = 13 }: { x: number; y: number; r?: number }) {
  const k = r / 13;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={PAL.purple} />
      <circle cx={x} cy={y - 4 * k} r={5.2 * k} fill={PAL.white} />
      <path d={`M${x - 9.4 * k} ${y + 8.6 * k}Q${x} ${y - 1.4 * k} ${x + 9.4 * k} ${y + 8.6 * k}Z`} fill={PAL.white} />
    </g>
  );
}

export type LoginFocus = 'account' | 'name' | 'code';

/**
 * The log-in window of l.login (a family, docs/tekenstijl.md "Abstracte woorden in families"): a
 * window with a sky-blue title bar, your account (the purple avatar of "inloggen") on top, the
 * user-name field (a small person and a written name) and under it the secret field. Only the
 * yellow glow of "what is meant" moves: on the avatar (het account), on the name field (de
 * gebruikersnaam) or on the code field (de inlogcode, where the secret field is six boxes and the
 * phone that got the code stands beside it).
 */
export function LoginWindow({ focus }: { focus: LoginFocus }) {
  const code = focus === 'code';
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The window */}
      <rect x="12" y="16" width="96" height="90" rx="4" fill={PAL.paperShade} />
      <rect x="12" y="12" width="96" height="90" rx="4" fill={PAL.white} />
      <path d="M12 16A4 4 0 0 1 16 12H104A4 4 0 0 1 108 16V22H12Z" fill={PAL.sky} />
      {/* What is meant */}
      {focus === 'account' && glow(60, 41, 25, 21)}
      {focus === 'name' && <rect x="15" y="54" width="90" height="24" rx="4" fill={PAL.yellowLight} opacity=".85" />}
      {code && <rect x="15" y="77" width="90" height="23" rx="4" fill={PAL.yellowLight} opacity=".85" />}
      {/* The account */}
      <Avatar x={60} y={40} r={focus === 'account' ? 15 : 12} />
      {/* The user name: a small person and the name written */}
      <rect x="20" y="58" width="80" height="16" rx="2" fill={TINT} />
      <rect x="20" y="72" width="80" height="2" rx="1" fill={PAL.ice} />
      <circle cx="28.5" cy="63.2" r="2.8" fill={PAL.steel} />
      <path d="M24 71Q28.5 64.6 33 71Z" fill={PAL.steel} />
      <path d={script(39, 66, focus === 'name' ? 50 : 42)} fill="none" stroke={focus === 'name' ? PAL.navy : PAL.blueLight} strokeWidth={focus === 'name' ? 3.2 : 2.6} />
      {/* The secret: the password dots, or the six boxes of a login code */}
      {code ? (
        Array.from({ length: 6 }, (_, i) => (
          <g key={i}>
            <rect x={20 + i * 13.6} y="80" width="11.2" height="17" rx="2" fill={TINT} />
            <rect x={20 + i * 13.6} y="95" width="11.2" height="2" rx="1" fill={PAL.sky} />
            <circle cx={25.6 + i * 13.6} cy="88" r="2.8" fill={PAL.navy} />
          </g>
        ))
      ) : (
        <g>
          <rect x="20" y="80" width="80" height="16" rx="2" fill={TINT} />
          <rect x="20" y="94" width="80" height="2" rx="1" fill={PAL.ice} />
          {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={29 + i * 9} cy="87.6" r="2.6" fill={PAL.steel} />)}
        </g>
      )}
      <Shine d="M16 28V40" opacity={0.5} width={2.6} />
    </g>
  );
}

export default {
  // "het account": the account — the log-in window of l.login with the yellow glow of "what is meant"
  // on your account itself: the purple avatar of "inloggen", large, over the name and secret fields.
  'w.account': () => <LoginWindow focus="account" />,
} as Record<string, () => JSX.Element>;
