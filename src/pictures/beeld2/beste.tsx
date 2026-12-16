import type { JSX } from 'react';
import { BUST_SLEEVE, Hand, Motion, PAL, SKIN, Shine } from '../kit';

/**
 * The e-mail of the lesson "Writing to work" (l.email), shared by onderwerp, beste and nalezen: a mail
 * window with a blue title bar (a white envelope in it), the subject field on top, the opening line,
 * three lines of text, the closing line and the blue send button. Only one thing changes per word: a
 * yellow glow behind the part that is meant (docs/tekenstijl.md "Abstracte woorden in families").
 */
function MailWindow({ right = 108 }: { right?: number }) {
  const w = right - 12;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The window, its depth edge and the title bar with the envelope */}
      <rect x="12" y="15" width={w} height="92" rx="3" fill={PAL.paperShade} />
      <rect x="12" y="12" width={w} height="92" rx="3" fill={PAL.white} />
      <path d={`M15 12H${right - 3}Q${right} 12 ${right} 15V26H12V15Q12 12 15 12Z`} fill={PAL.sky} />
      <rect x="18" y="15" width="15" height="10" rx="1.4" fill={PAL.white} />
      <path d="M19.4 16.4L25.5 21L31.6 16.4" fill="none" stroke={PAL.skyShade} strokeWidth="1.5" />
      {/* The subject field */}
      <rect x="18" y="31" width={w - 12} height="13" rx="2" fill="#e3f5ff" />
      <path d="M24 37.5H62" stroke={PAL.slate} strokeWidth="4.4" />
      {/* The opening line ("Beste Karin,"), the text, the closing line ("Groet, Ali") */}
      <path d="M20 53H44" stroke={PAL.line} strokeWidth="4" />
      <path d={`M20 63H${right - 10}M20 71.5H${right - 14}M20 80H${right - 36}`} stroke={PAL.mist} strokeWidth="4" />
      <path d="M20 92H40" stroke={PAL.line} strokeWidth="4" />
      {/* The send button: a paper plane on blue */}
      <g transform={`translate(${right - 108} 0)`}>
        <rect x="80" y="86" width="22" height="13" rx="2" fill={PAL.skyShade} />
        <rect x="80" y="85" width="22" height="13" rx="2" fill={PAL.sky} />
        <path d="M85 91.5L97 87.5L93 95.5L90.6 92.2Z" fill={PAL.white} />
      </g>
      <Shine d="M16 32V42" width={2} opacity={0.5} />
    </g>
  );
}

export default {
  // "beste": dear (at the start of a letter or e-mail) — the e-mail of this lesson (as in
  // onderwerp) with a yellow glow behind the opening line, the first line under the subject, and a
  // hand waving hello beside it. A memory picture ('hook'); "de groet" (l.texting) is the same glow and
  // wave on the last line of a message.
  'w.beste': () => (
    <g>
      <MailWindow right={88} />
      <rect x="13" y="45" width="97" height="16" rx="3" fill={PAL.yellowLight} opacity=".85" />
      <path d="M20 53H44" stroke={PAL.slate} strokeWidth="5" strokeLinecap="round" />
      <Hand pose="open" x={98} y={90} rotate={-6} scale={0.72} skin={SKIN.amina} sleeve={BUST_SLEEVE.amina} arm={60} />
      <Motion x={97} y={44} dir={-90} spread={110} n={3} len={5} gap={14} width={3} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
