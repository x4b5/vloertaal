import type { CultureTranslation } from '../culture/types';

/** "Het verhaal" in Polish (src/content/verhaal.ts): the ten parts and the few texts of its screens. */
const t: CultureTranslation = {
  ui: {},
  gloss: {
    'v.u.titel': 'Historia', // nieuw, nalezen
    'v.u.deel': 'Część {n} z {m}', // nieuw, nalezen
    'v.u.vorige': 'Poprzednio', // nieuw, nalezen
    'v.u.morgen': 'Jutro ciąg dalszy historii.', // nieuw, nalezen
    'v.u.uit': 'Koniec historii. Dobra robota!', // nieuw, nalezen
    'v.u.schrijf': 'Co piszesz?', // nieuw, nalezen
    'v.1.t': 'Karteczka', // nieuw, nalezen
    'v.1.1': 'Dzień dobry! Witamy w zespole.', // nieuw, nalezen
    'v.1.2': 'To jest twoja szafka, numer siedem.', // nieuw, nalezen
    'v.1.3': 'Witaj! Zajrzyj jutro do stołówki.', // nieuw, nalezen
    'v.1.4': 'Karteczka? Kto to napisał?', // nieuw, nalezen
    'v.1.a': 'Nie wiem.', // nieuw, nalezen
    'v.1.b': 'Do jutra.', // nieuw, nalezen
    'v.1.c': 'Nie, dziękuję.', // nieuw, nalezen
    'v.1.r': 'Ciekawe! Jutro zajrzymy do stołówki.', // nieuw, nalezen
    'v.2.t': 'Kawa', // nieuw, nalezen
    'v.2.1': 'Zobacz, na stole stoi kubek.', // nieuw, nalezen
    'v.2.2': 'To dla ciebie. Miłego dnia!', // nieuw, nalezen
    'v.2.3': 'Czy ta kawa jest dla ciebie?', // nieuw, nalezen
    'v.2.a': 'Nie, jest poniedziałek.', // nieuw, nalezen
    'v.2.b': 'Tak, ta jest dla mnie.', // nieuw, nalezen
    'v.2.c': 'Tak, przyjdę jutro.', // nieuw, nalezen
    'v.2.r': 'Kawa jest jeszcze ciepła. Kto tu był przed chwilą?', // nieuw, nalezen
    'v.3.t': 'Czy to Bram?', // nieuw, nalezen
    'v.3.1': 'Myślę, że to Bram.', // nieuw, nalezen
    'v.3.2': 'Ja? Nie, ja nigdy nie piszę karteczek.', // nieuw, nalezen
    'v.3.3': 'Zobacz, ktoś pisze niebieskim długopisem.', // nieuw, nalezen
    'v.3.4': 'Masz niebieski długopis?', // nieuw, nalezen
    'v.3.a': 'Nie, mój długopis jest czarny.', // nieuw, nalezen
    'v.3.b': 'Nie, jadę autobusem.', // nieuw, nalezen
    'v.3.c': 'Tak, do piątej.', // nieuw, nalezen
    'v.3.r': 'Czekaj! Tam leży niebieski długopis. Czyj on jest?', // nieuw, nalezen
    'v.4.t': 'Niebieski długopis', // nieuw, nalezen
    'v.4.1': 'Hej, to mój długopis!', // nieuw, nalezen
    'v.4.2': 'Amina, czy to ty piszesz karteczki?', // nieuw, nalezen
    'v.4.3': 'Nie. Ktoś pożyczył mój długopis.', // nieuw, nalezen
    'v.4.4': 'O co chcesz zapytać Aminę?', // nieuw, nalezen
    'v.4.a': 'O której jest przerwa?', // nieuw, nalezen
    'v.4.b': 'Gdzie jest wyjście?', // nieuw, nalezen
    'v.4.c': 'Kto pożyczył twój długopis?', // nieuw, nalezen
    'v.4.r': 'Amina mówi: ktoś w okularach!', // nieuw, nalezen
    'v.5.t': 'Ktoś w okularach', // nieuw, nalezen
    'v.5.1': 'Jada, ty masz okulary!', // nieuw, nalezen
    'v.5.2': 'To są okulary ochronne. To nie byłam ja.', // nieuw, nalezen
    'v.5.3': 'Przyjdź jutro do dużych drzwi. O dziesiątej.', // nieuw, nalezen
    'v.5.4': 'O której masz tam być?', // nieuw, nalezen
    'v.5.a': 'O drugiej.', // nieuw, nalezen
    'v.5.b': 'O dziesiątej.', // nieuw, nalezen
    'v.5.c': 'O dwunastej.', // nieuw, nalezen
    'v.5.r': 'Dobrze. W takim razie idę z tobą.', // nieuw, nalezen
    'v.6.t': 'Przy dużych drzwiach', // nieuw, nalezen
    'v.6.1': 'Jest dziesiąta. Nikogo nie widzę.', // nieuw, nalezen
    'v.6.2': 'Co tu robicie?', // nieuw, nalezen
    'v.6.3': 'Stoi tu karton. Czy jest twój?', // nieuw, nalezen
    'v.6.a': 'Nie wiem. Zaraz zobaczę.', // nieuw, nalezen
    'v.6.b': 'Tak, chce mi się jeść.', // nieuw, nalezen
    'v.6.c': 'Nie, na dworze pada.', // nieuw, nalezen
    'v.6.r': 'Zobacz, na kartonie jest twoje imię!', // nieuw, nalezen
    'v.7.t': 'Karton', // nieuw, nalezen
    'v.7.1': 'No, otwórz karton!', // nieuw, nalezen
    'v.7.2': 'Rękawice! Ładne.', // nieuw, nalezen
    'v.7.3': 'Dobrze pasują?', // nieuw, nalezen
    'v.7.a': 'Tak, przyjdą jutro.', // nieuw, nalezen
    'v.7.b': 'Nie, jest piątek.', // nieuw, nalezen
    'v.7.c': 'Tak, pasują bardzo dobrze.', // nieuw, nalezen
    'v.7.r': 'Idealnie? Kto w takim razie zna twój rozmiar?', // nieuw, nalezen
    'v.8.t': 'Kto zna mój rozmiar?', // nieuw, nalezen
    'v.8.1': 'Henk ma listę ze wszystkimi rozmiarami.', // nieuw, nalezen
    'v.8.2': 'A Henk ma okulary!', // nieuw, nalezen
    'v.8.3': 'Idzie Henk. O co go zapytasz?', // nieuw, nalezen
    'v.8.a': 'Henk, ty też jesteś nowy?', // nieuw, nalezen
    'v.8.b': 'Henk, czy to ty piszesz karteczki?', // nieuw, nalezen
    'v.8.c': 'Henk, gdzie jest autobus?', // nieuw, nalezen
    'v.8.r': 'Przyjdź jutro wcześnie. Wtedy wszystko opowiem.', // nieuw, nalezen
    'v.9.t': 'Historia Henka', // nieuw, nalezen
    'v.9.1': 'Tak, to ja piszę karteczki.', // nieuw, nalezen
    'v.9.2': 'Trzydzieści lat temu byłem tu nowy.', // nieuw, nalezen
    'v.9.3': 'Nikt ze mną nie rozmawiał. To było trudne.', // nieuw, nalezen
    'v.9.4': 'Wtedy dostałem karteczkę od kolegi z pracy.', // nieuw, nalezen
    'v.9.a': 'Jak miło. Dziękuję, Henk.', // nieuw, nalezen
    'v.9.b': 'Szkoda. Nie mam czasu.', // nieuw, nalezen
    'v.9.c': 'Ale drogo. Nie, dziękuję.', // nieuw, nalezen
    'v.9.r': 'Jutro przychodzi ktoś nowy. Pomożesz mi?', // nieuw, nalezen
    'v.10.t': 'Twoja karteczka', // nieuw, nalezen
    'v.10.1': 'Dziś zaczyna Sara. Jest nowa.', // nieuw, nalezen
    'v.10.2': 'Oto niebieski długopis.', // nieuw, nalezen
    'v.10.3': 'Napiszesz dzisiaj karteczkę?', // nieuw, nalezen
    'v.10.a': 'Przepraszam! Jutro nie mogę.', // nieuw, nalezen
    'v.10.b': 'Uwaga! Podłoga jest mokra.', // nieuw, nalezen
    'v.10.c': 'Witaj! Zajrzyj jutro do stołówki.', // nieuw, nalezen
    'v.10.r': 'Bardzo dobrze! Teraz karteczki piszesz ty.', // nieuw, nalezen
  },
};

export default t;
