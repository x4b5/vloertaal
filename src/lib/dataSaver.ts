/**
 * The phone's Data Saver (Chrome and Samsung Internet on Android: navigator.connection.saveData;
 * the "Lite mode" of older Chrome too). On, the app fetches nothing ahead in the background: no
 * lesson's sound before it is played (src/lib/lessonClips.ts) and no topic kept on the phone by
 * default (src/lib/offline.ts offlineAuto). Unknown (iOS, Firefox): off. Phase 3, 4 November 2026.
 */
export function dataSaverOn(): boolean {
  try {
    return typeof navigator !== 'undefined' && Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
  } catch {
    return false;
  }
}

type Connection = EventTarget & { type?: string };
const connectionOf = (): Connection | undefined => {
  try {
    return typeof navigator !== 'undefined' ? (navigator as Navigator & { connection?: Connection }).connection : undefined;
  } catch {
    return undefined;
  }
};

/**
 * On mobile data now (Chrome on Android: navigator.connection.type 'cellular'). Then a topic is
 * not kept on the phone ahead by default: it waits for wifi (src/lib/offline.ts
 * offlineWaitsForWifi). Measured on 19 December 2026: the first topic in all the lessons' voices
 * is about 4 MB, the app itself about 1.8 MB. Unknown (iOS, Firefox, a computer): not mobile data.
 */
export function onMobileData(): boolean {
  try {
    return connectionOf()?.type === 'cellular';
  } catch {
    return false;
  }
}

/** Calls `fn` when the phone switches between wifi and mobile data (where the browser says so). */
export function onConnectionChange(fn: () => void): () => void {
  const c = connectionOf();
  if (!c || typeof c.addEventListener !== 'function') return () => {};
  c.addEventListener('change', fn);
  return () => c.removeEventListener('change', fn);
}
