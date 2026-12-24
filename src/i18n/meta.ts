import type { HelpLanguage, LangCode, UiCode, UiKey } from './types';

/**
 * What the app needs about each help language before its pack is loaded (the packs are loaded on
 * demand, src/i18n/index.ts): the language list and the "Polski?" guess page. Picker order: the
 * largest newcomer groups first, then labour-migration languages.
 *
 * `ui` holds the strings of the guess page (the question, its two answers and what the app is), and
 * the start screen's line when a file did not load (src/components/Splash.tsx), in the default (no
 * gender chosen) form. They are
 * copies of the packs' own strings; tests/i18n.test.ts checks that they stay the same.
 */
export interface LangMeta<C extends UiCode = LangCode> {
  code: C;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
  gendered: boolean;
  reviewed: boolean;
  ui: Pick<Record<UiKey, string>, 'chooseLanguage' | 'langGuessYes' | 'langGuessOther' | 'langGuessDutch' | 'privacyLink' | 'appTagline' | 'loadFailed' | 'retry' | 'routeTitle' | 'routeLearn' | 'routeRules'>;
  /**
   * A country flag beside the name in the language list, only where a flag is not sensitive (the
   * owner's choice). Left out ON PURPOSE, please keep it that way:
   *  - ar: Arabic is spoken in more than 20 countries; no one flag is "Arabic";
   *  - ti: an Eritrean (regime) flag is painful for refugees, and Tigray's is sensitive too;
   *  - fa: the Iranian flag stands for the regime many fled;
   *  - prs: the Afghan flag is contested (the Taliban flag or the old tricolour);
   *  - es, pt, fr: spoken in many countries (Spain and Latin America; Portugal, Brazil and
   *    Cape Verde; France, Belgium and much of Africa); no one flag is the language;
   *  - de: the same reason in a smaller way (Germany, Austria, Switzerland);
   *  - so: Somalia, Somaliland, Djibouti, Ethiopia and Kenya; the Somali flag is contested in Somaliland;
   *  - English (no meta here) is a bridge language, not a country.
   * Without a flag the list shows `sample` instead: a small tile with a few letters of the script.
   */
  flag?: string;
  /** Letters of the language's script on a calm tile, where there is no flag (same size). */
  sample?: string;
}

export const languageMeta: readonly LangMeta[] = [
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', dir: 'rtl', gendered: true, reviewed: false, ui: { chooseLanguage: 'اختيار لغة المساعدة', langGuessYes: 'نعم', langGuessOther: 'لغة أخرى', langGuessDutch: 'أتكلّم بعض الهولندية', privacyLink: 'قراءة بيان الخصوصية (بالهولندية)', appTagline: 'الهولندية لمكان العمل', loadFailed: 'لم يتم التحميل. هل الإنترنت متصل؟', retry: 'إعادة المحاولة', routeTitle: 'ماذا نتعلّم؟', routeLearn: 'تعلّم الهولندية للعمل، وكيف يسير العمل هنا', routeRules: 'أتكلّم الهولندية: قواعد العمل فقط' }, sample: 'ع' },
  { code: 'ti', name: 'Tigrinya', nativeName: 'ትግርኛ', dir: 'ltr', gendered: true, reviewed: false, ui: { chooseLanguage: 'ቋንቋ ሓገዝኩም ምረጹ', langGuessYes: 'እወ', langGuessOther: 'ካልእ ቋንቋ', langGuessDutch: 'ሒደት ሆላንድኛ እዛረብ እየ', privacyLink: 'መግለጺ ብሕትውና ምንባብ (ብሆላንድኛ)', appTagline: 'ሆላንድኛ ንቦታ ስራሕ', loadFailed: 'ኣይተጻዕነን። ኢንተርነት ኣሎ ድዩ?', retry: 'ዳግማይ ምፍታን', routeTitle: 'እንታይ ክትመሃሩ ትደልዩ?', routeLearn: 'ንስራሕ ሆላንድኛ ምምሃርን ስራሕ ኣብዚ ከመይ ከም ዝኸይድን', routeRules: 'ሆላንድኛ እዛረብ እየ፡ ሕግታት ስራሕ ጥራይ' }, sample: 'ሀ' },
  { code: 'fa', name: 'Persian (Iran)', nativeName: 'فارسی', dir: 'rtl', gendered: false, reviewed: false, ui: { chooseLanguage: 'زبان خود را انتخاب کنید', langGuessYes: 'بله', langGuessOther: 'زبان دیگر', langGuessDutch: 'کمی هلندی بلدم', privacyLink: 'بیانیهٔ حریم خصوصی را بخوانید (به هلندی)', appTagline: 'هلندی برای محیط کار', loadFailed: 'بارگیری نشد. اینترنت وصل است؟', retry: 'دوباره امتحان کنید', routeTitle: 'چه می‌خواهید یاد بگیرید؟', routeLearn: 'یادگیری هلندی برای کار، و اینکه کار اینجا چطور است', routeRules: 'هلندی بلدم: فقط قوانین کار' }, sample: 'فا' },
  { code: 'prs', name: 'Dari (Afghanistan)', nativeName: 'دری', dir: 'rtl', gendered: false, reviewed: false, ui: { chooseLanguage: 'زبان کمکی خود را انتخاب کنید', langGuessYes: 'بلی', langGuessOther: 'زبان دیگر', langGuessDutch: 'کمی هالندی بلد هستم', privacyLink: 'بیانیهٔ حریم خصوصی را بخوانید (به هالندی)', appTagline: 'هالندی برای جای کار', loadFailed: 'بارگیری نشد. انترنت وصل است؟', retry: 'دوباره کوشش کنید', routeTitle: 'چه می‌خواهید یاد بگیرید؟', routeLearn: 'آموختن هالندی برای کار، و اینکه کار در اینجا چگونه است', routeRules: 'هالندی را بلد هستم: فقط قوانین کار' }, sample: 'دری' },
  // Somali (5 November 2026, the owner's request). No flag: Somali is spoken in Somalia, Somaliland,
  // Djibouti, Ethiopia and Kenya, and the flag is sensitive for some (see `flag` above).
  { code: 'so', name: 'Somali', nativeName: 'Soomaali', dir: 'ltr', gendered: false, reviewed: false, ui: { chooseLanguage: 'Dooro luqadda caawinta', langGuessYes: 'Haa', langGuessOther: 'Luqad kale', langGuessDutch: 'Waxaan ku hadlaa xoogaa Af-Holandiis ah', privacyLink: 'Akhri bayaanka asturnaanta (Af-Holandiis)', appTagline: 'Af-Holandiis shaqada loogu talagalay', loadFailed: 'Lama soo rarin. Internet ma haysaa?', retry: 'Isku day mar kale', routeTitle: 'Maxaad rabtaa inaad barato?', routeLearn: 'Baro Af-Holandiiska shaqada – iyo sida shaqadu halkan u socoto', routeRules: 'Horey ayaan ugu hadlaa Af-Holandiis: xeerarka shaqada oo keliya' }, sample: 'Dh' },
  { code: 'uk', name: 'Ukrainian', nativeName: 'Українська', dir: 'ltr', gendered: true, reviewed: false, ui: { chooseLanguage: 'Обери мову підказок', langGuessYes: 'Так', langGuessOther: 'Інша мова', langGuessDutch: 'Я вже трохи говорю нідерландською', privacyLink: 'Прочитати заяву про конфіденційність (нідерландською)', appTagline: 'Нідерландська для роботи', loadFailed: 'Не завантажилося. Чи є інтернет?', retry: 'Спробувати ще раз', routeTitle: 'Що ти хочеш вивчати?', routeLearn: 'Вивчати нідерландську для роботи і те, як тут влаштована робота', routeRules: 'Я вже говорю нідерландською: лише правила роботи' }, flag: '🇺🇦' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', dir: 'ltr', gendered: false, reviewed: false, ui: { chooseLanguage: 'Yardım dilini seç', langGuessYes: 'Evet', langGuessOther: 'Başka dil', langGuessDutch: 'Biraz Hollandaca konuşuyorum', privacyLink: 'Gizlilik açıklamasını oku (Hollandaca)', appTagline: 'İş yeri için Hollandaca', loadFailed: 'Yüklenmedi. İnternet var mı?', retry: 'Tekrar dene', routeTitle: 'Ne öğrenmek istiyorsun?', routeLearn: 'İş için Hollandaca ve burada işin nasıl yürüdüğünü öğren', routeRules: 'Hollandaca biliyorum: sadece iş kuralları' }, flag: '🇹🇷' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski', dir: 'ltr', gendered: true, reviewed: false, ui: { chooseLanguage: 'Wybierz język pomocy', langGuessYes: 'Tak', langGuessOther: 'Inny język', langGuessDutch: 'Mówię już trochę po niderlandzku', privacyLink: 'Przeczytaj oświadczenie o prywatności (po niderlandzku)', appTagline: 'Niderlandzki do pracy', loadFailed: 'Nie załadowało się. Czy jest internet?', retry: 'Spróbuj ponownie', routeTitle: 'Czego chcesz się uczyć?', routeLearn: 'Nauka niderlandzkiego do pracy i tego, jak tu wygląda praca', routeRules: 'Mówię już po niderlandzku: tylko zasady pracy' }, flag: '🇵🇱' },
  { code: 'ro', name: 'Romanian', nativeName: 'Română', dir: 'ltr', gendered: true, reviewed: false, ui: { chooseLanguage: 'Alege limba de ajutor', langGuessYes: 'Da', langGuessOther: 'Altă limbă', langGuessDutch: 'Vorbesc deja puțină olandeză', privacyLink: 'Citește declarația de confidențialitate (în olandeză)', appTagline: 'Olandeză pentru locul de muncă', loadFailed: 'Nu s-a încărcat. Ai internet?', retry: 'Încearcă din nou', routeTitle: 'Ce vrei să înveți?', routeLearn: 'Învață olandeză pentru muncă și cum se lucrează aici', routeRules: 'Vorbesc deja olandeză: doar regulile muncii' }, flag: '🇷🇴' },
  { code: 'bg', name: 'Bulgarian', nativeName: 'Български', dir: 'ltr', gendered: true, reviewed: false, ui: { chooseLanguage: 'Избери език за помощ', langGuessYes: 'Да', langGuessOther: 'Друг език', langGuessDutch: 'Вече говоря малко нидерландски', privacyLink: 'Прочети декларацията за поверителност (на нидерландски)', appTagline: 'Нидерландски за работното място', loadFailed: 'Не се зареди. Има ли интернет?', retry: 'Опитай отново', routeTitle: 'Какво искаш да учиш?', routeLearn: 'Нидерландски за работа и как се работи тук', routeRules: 'Вече говоря нидерландски: само правилата в работата' }, flag: '🇧🇬' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', dir: 'ltr', gendered: true, reviewed: false, ui: { chooseLanguage: 'Elige tu idioma de ayuda', langGuessYes: 'Sí', langGuessOther: 'Otro idioma', langGuessDutch: 'Ya hablo algo de neerlandés', privacyLink: 'Leer la declaración de privacidad (en neerlandés)', appTagline: 'Neerlandés para el trabajo', loadFailed: 'No se ha cargado. ¿Tienes internet?', retry: 'Intentar de nuevo', routeTitle: '¿Qué quieres aprender?', routeLearn: 'Aprender neerlandés para el trabajo, y cómo funciona el trabajo aquí', routeRules: 'Ya hablo neerlandés: solo las reglas del trabajo' }, sample: 'Ñ' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', dir: 'ltr', gendered: true, reviewed: false, ui: { chooseLanguage: 'Escolhe a tua língua de ajuda', langGuessYes: 'Sim', langGuessOther: 'Outra língua', langGuessDutch: 'Já falo um pouco de neerlandês', privacyLink: 'Ler a declaração de privacidade (em neerlandês)', appTagline: 'Neerlandês para o trabalho', loadFailed: 'Não carregou. Tens internet?', retry: 'Tentar de novo', routeTitle: 'O que queres aprender?', routeLearn: 'Aprender neerlandês para o trabalho, e como funciona o trabalho aqui', routeRules: 'Já falo neerlandês: só as regras do trabalho' }, sample: 'Ã' },
  { code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr', gendered: true, reviewed: false, ui: { chooseLanguage: 'Choisis ta langue d’aide', langGuessYes: 'Oui', langGuessOther: 'Autre langue', langGuessDutch: 'Je parle déjà un peu néerlandais', privacyLink: 'Lire la déclaration de confidentialité (en néerlandais)', appTagline: 'Le néerlandais pour le travail', loadFailed: 'Pas chargé. Tu as internet ?', retry: 'Réessayer', routeTitle: 'Qu’est-ce que tu veux apprendre ?', routeLearn: 'Apprendre le néerlandais pour le travail, et comment le travail se passe ici', routeRules: 'Je parle déjà néerlandais : seulement les règles du travail' }, sample: 'Ç' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr', gendered: false, reviewed: false, ui: { chooseLanguage: 'Wähle deine Hilfssprache', langGuessYes: 'Ja', langGuessOther: 'Andere Sprache', langGuessDutch: 'Ich spreche schon etwas Niederländisch', privacyLink: 'Datenschutzerklärung lesen (auf Niederländisch)', appTagline: 'Niederländisch für die Arbeit', loadFailed: 'Nicht geladen. Hast du Internet?', retry: 'Erneut versuchen', routeTitle: 'Was möchtest du lernen?', routeLearn: 'Niederländisch für die Arbeit lernen – und wie Arbeit hier läuft', routeRules: 'Ich spreche schon Niederländisch: nur die Regeln bei der Arbeit' }, sample: 'ß' },
];

export const LANG_CODES: readonly LangCode[] = languageMeta.map((l) => l.code);

/**
 * "Nederlands – ik spreek al Nederlands": the work-rules track (src/lib/track.ts). Not a help
 * language, so not in languageMeta (or LANG_CODES): the language list shows it as its own option,
 * only while RULES_TRACK is on. The phone's languages never guess it as a help language: a phone
 * that puts Dutch first gets the list at once, with this card at the bottom as on every phone
 * (src/lib/langGuess.ts dutchFirst), never a question in Dutch, which a newcomer with a Dutch
 * phone could not read. Only vloertaal.nl/?taal=nl puts the card on top (askedRules).
 */
export const NL_META: LangMeta<'nl'> = {
  code: 'nl',
  name: 'ik spreek al Nederlands',
  nativeName: 'Nederlands',
  dir: 'ltr',
  gendered: false,
  reviewed: true,
  ui: { chooseLanguage: 'Kies je taal', langGuessYes: 'Ja', langGuessOther: 'Andere taal', langGuessDutch: 'Ik spreek al wat Nederlands', privacyLink: 'Lees de privacyverklaring', appTagline: 'Werken in Nederland: zo gaat het', loadFailed: 'Niet geladen. Is er internet?', retry: 'Opnieuw proberen', routeTitle: 'Wat wil je leren?', routeLearn: 'Nederlands leren voor je werk, en hoe werk hier gaat', routeRules: 'Ik spreek al (een beetje) Nederlands: alleen de werkregels' },
  flag: '🇳🇱',
};

/** Under "Ik spreek al (een beetje) Nederlands" in the language list: the rest of the same sentence, what that
 *  track teaches (not the language, the work: src/content/regels), so a learner who speaks Dutch
 *  knows to go there (the owner's wording, 2 November 2026). */
export const NL_MORE = '…en ik wil meer leren over werk: regels, rechten en geld.';

/** "English only" in the language list: a bridge language, not a country, so no flag (see LangMeta.flag). */
export const ENGLISH_SAMPLE = 'Aa';

/** What the language list shows beside a name: a flag, or a tile with letters of the script. null = English. */
export function languageMark(code: UiCode | null): { flag: string } | { sample: string } {
  if (code === null) return { sample: ENGLISH_SAMPLE };
  const m = langMeta(code);
  return m?.flag ? { flag: m.flag } : { sample: m?.sample ?? '' };
}

export function langMeta(code: LangCode | null | undefined): LangMeta | undefined;
export function langMeta(code: UiCode | null | undefined): LangMeta<UiCode> | undefined;
export function langMeta(code: UiCode | null | undefined): LangMeta<UiCode> | undefined {
  if (code === 'nl') return NL_META;
  return languageMeta.find((l) => l.code === code);
}

/** A stand-in help language with only the guess page's strings (before the pack has loaded). */
export function metaLanguage(meta: LangMeta<UiCode>): HelpLanguage {
  return { code: meta.code, name: meta.name, nativeName: meta.nativeName, dir: meta.dir, reviewed: meta.reviewed, ui: { ...meta.ui }, gloss: {} };
}

/** A help language's code as a `lang` attribute: Dari ("prs") as "fa-AF", which phones' voices
 *  and screen readers know (as for its dates and plurals). */
export function langTag(code: string): string {
  return code === 'prs' ? 'fa-AF' : code;
}
