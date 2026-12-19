import { helpVoice } from './audio';
import { hasHelpClips } from './helpAudio';

/**
 * Can a text in help language `code` be heard on this phone: recorded lines for it
 * (public/audio-help), or the phone's own voice for that language? Used to ask "Lees je makkelijk in
 * je eigen taal?" only where "read it to me" can be kept (src/lib/readAloud.ts asksReading).
 * Outside a browser (tests, the page builder) it cannot be known: then yes, as before.
 */
export function helpHeard(code: string): boolean {
  if (typeof window === 'undefined') return true;
  return hasHelpClips(code) || Boolean(helpVoice(code));
}
