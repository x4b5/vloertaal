import { useState } from 'react';
import { ui } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { OWN_MAX, REASONS, type ReasonId } from '../lib/reason';
import { NlPair } from './NlPair';
import '../melding.css';

/**
 * "Waarom leer jij Nederlands?" (src/lib/reason.ts): a calm card on its own page behind a line under
 * the next lesson (src/components/HomeOffer.tsx), once, built like "Er is iets veranderd" (NoticeCard). Six pictures to tap (as many as fit) and a
 * field for a reason of one's own (12 December 2026), then [Klaar]; [Later] closes it without a
 * choice. Either way it does not come back.
 */
export function ReasonCard({ lang, onDone }: { lang?: HelpLanguage; onDone: (ids: ReasonId[], own?: string) => void }) {
  const rtl = lang?.dir === 'rtl';
  const [picked, setPicked] = useState<ReasonId[]>([]);
  const [own, setOwn] = useState('');

  const toggle = (id: ReasonId) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <section className="notice-card reason-card" aria-labelledby="reason-title" dir={rtl ? 'rtl' : undefined}>
      <div className="notice-head">
        <span className="notice-icon" aria-hidden>💬</span>
        <h2 id="reason-title" className="notice-title">
          <NlPair nlFirst nl="Waarom leer jij Nederlands?" nlClass="notice-nl" className="notice-help" text={ui('reasonTitle', lang)} />
        </h2>
      </div>
      <p className="notice-line">
        <NlPair nlFirst nl="Kies wat bij je past." nlClass="notice-text-nl" className="notice-text-help" text={ui('reasonHint', lang)} />
      </p>
      <div className="reason-grid">
        {REASONS.map((r) => (
          <button key={r.id} type="button" className="btn reason-pick" data-reason={r.id} aria-pressed={picked.includes(r.id)} onClick={() => toggle(r.id)}>
            <span className="reason-emoji" aria-hidden>{r.emoji}</span>
            <NlPair nlFirst nl={r.nl} nlClass="notice-btn-nl" text={ui(r.key, lang)} />
          </button>
        ))}
      </div>
      {/* A reason of one's own, in any language (dir="auto": the line takes the direction of what is typed). */}
      <label className="reason-own">
        <NlPair nlFirst nl="Of schrijf je eigen reden:" nlClass="notice-text-nl" className="notice-text-help" text={ui('reasonOwnLabel', lang)} />
        <input className="reason-own-input" type="text" dir="auto" maxLength={OWN_MAX} value={own} onChange={(e) => setOwn(e.target.value)} />
      </label>
      <div className="notice-actions">
        <button type="button" className="btn btn-primary notice-ok reason-done" disabled={!picked.length && !own.trim()} onClick={() => onDone(picked, own)}>
          <NlPair nlFirst nl="Klaar" nlClass="notice-btn-nl" text={ui('reasonDone', lang)} />
        </button>
        <button type="button" className="btn notice-more reason-later" onClick={() => onDone([])}>
          <NlPair nlFirst nl="Later" nlClass="notice-btn-nl" text={ui('certLater', lang)} />
        </button>
      </div>
    </section>
  );
}
