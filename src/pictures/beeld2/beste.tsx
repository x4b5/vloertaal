import type { JSX } from 'react';
import { Hand, Motion, BUST_SLEEVE, PAL, SKIN } from '../kit';
import { MailWindow } from './nalezen';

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
      <Hand pose="press" mirror x={82} y={84} rotate={-52} scale={0.8} skin={SKIN.amina} sleeve={BUST_SLEEVE.amina} arm={60} />
      <Motion x={100} y={42} dir={-90} spread={110} n={3} len={5} gap={14} width={3} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
