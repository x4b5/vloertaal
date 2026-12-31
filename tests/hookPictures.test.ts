import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { allWords, findLesson } from '../src/content/curriculum';
import { buildLesson } from '../src/lib/exercises';
import { hasPicture, introPicture } from '../src/lib/wordPicture';

/**
 * Memory pictures (Word.picture 'hook', the owner's question of 2 November 2026: where does a
 * picture still help a hard word?). Shown on the intro card, where the gloss says what the word
 * means; never as the answer of a picture choice or in a match, where it could point to another word.
 */
// "opbouwen" and "halve dagen" (l.backtowork, 5 November 2026, src/pictures/group38.tsx).
const HOOKS = ['w.huur', 'w.borg', 'w.boete', 'w.verlof', 'w.wachtdag', 'w.bruto', 'w.netto', 'w.feestdag', 'w.allergie', 'w.belasting', 'w.zorgverzekering', 'w.opbouwen', 'w.halvedagen',
  // "moeilijk" and "makkelijk" (l.howto, 14 November 2026, src/pictures/group51.tsx): a pair, a knot
  // against a straight line; alone neither picture says its word.
  'w.moeilijk', 'w.makkelijk',
  // Abstract words with one plain scene (the owner, 12 December 2026: "maak zelf de afweging"), groupHookA-D.
  'w.zorgenmaken', 'w.ineens', 'w.twijfelen', 'w.vriendelijk', 'w.geduld', 'w.druk', 'w.proberen', 'w.oplossing', 'w.kritiek', 'w.verbeterpunt', 'w.agenda', 'w.beurt', 'w.nadoen', 'w.onveilig', 'w.veilig', 'w.ietsmis', 'w.onbekend', 'w.wegblijven', 'w.keuze', 'w.wijziging', 'w.beschikbaar', 'w.aanvragen', 'w.tijdelijk', 'w.vrij',
  // "stoppen" (l.onoff, 14 November 2026, src/pictures/group52.tsx): also to stop working, to quit;
  // as a pictured word its red bar took over the picture of "Ik denk erover om te stoppen".
  'w.stoppen',
  // "veel" (u.basis, 5 December 2026, src/pictures/group35.tsx): a high pile of boxes, which alone
  // could be "de dozen". Owner's choice, 5 December 2026, after the didactics review.
  'w.veel',
  // "zaterdag" (drawing review, 20 December 2026): the sixth column of the week strip is not Saturday in every
  // country (the week starts on Saturday or Sunday in some), so the picture needs the gloss.
  'w.zaterdag',
  // "maandag" (the same review): the first column is Monday only where the week starts on Monday.
  'w.maandag',
  // More words with a picture (the owner, 9 December 2026, src/pictures/groupBeeld.tsx): one plain
  // scene each, but a word of the same lesson looks too much like it, or it needs the gloss.
  'w.welkom', 'w.ondervierogen', 'w.uitbetalen', 'w.toeslag', 'w.ontslag', 'w.reisplanner', 'w.achteraan', 'w.vooraan',
  'w.klaarleggen', 'w.onderspanning', 'w.spanningsloos', 'w.millimeter', 'w.aanwezig', 'w.afwezig', 'w.momentje', 'w.op', 'w.groot',
  // Abstract words in five families (the owner, 9 December 2026, src/pictures/groupAbstract.tsx):
  // one template per family, the meaning in the difference, so never one alone as an answer.
  // Wie (overrides the owner's choice of 5 December 2026 for ik, jij, wij, ze):
  'w.ik', 'w.jij', 'w.wij', 'w.ze',
  // Borden:
  'w.moeten', 'w.mogen', 'w.verplicht', 'w.ikmoet', 'w.ikmag',
  // Gesprek:
  'w.klopt', 'w.vraag', 'w.onderbreken', 'w.uitpraten', 'w.doorvragen', 'w.misverstand', 'w.uitleg',
  // Tijd:
  'w.gisteren', 'w.vanochtend', 'w.nu', 'w.meteen', 'w.straks', 'w.later', 'w.al', 'w.nogniet', 'w.altijd', 'w.nooit',
  // Hoeveelheid:
  'w.genoeg', 'w.teveel', 'w.meer', 'w.meerdan', 'w.alles',
  // Every drawable word, in portions (the owner, 16 December 2026, src/pictures/groupBeeld2.tsx).
  // Portie 1, gezondheid, ziek zijn en verlof:
  'w.calamiteitenverlof', 'w.ouderschapsverlof', 'w.zorgverlof', 'w.geboorteverlof', 'w.vrijvragen', 'w.goedkeuren', 'w.verlopen', 'w.drukte',
  'w.aanvraag', 'w.permaand', 'w.herstellen', 'w.nietlekker', 'w.uitzieken', 'w.letsel', 'w.spoed', 'w.somber', 'w.werkdruk',
  'w.ploegendienst', 'w.heimwee', 'w.alleen', 'w.verward', 'w.voorzichtig', 'w.wachten', 'w.haast',
  // Portie 2, opleiding en stage:
  'w.onthouden', 'w.zelfstandig', 'w.oefenen', 'w.vastleggen', 'w.slagen', 'w.halen', 'w.waarderen', 'w.bijbaan', 'w.nauwkeurig', 'w.meeloopdag',
  'w.aanmelden', 'w.opendag', 'w.praktijkopleider', 'w.stagebegeleider', 'w.leerbedrijf', 'w.voorbeeld', 'w.verslag', 'w.begeleiding', 'w.gezakt',
  // Portie 3, online, contact en gegevens:
  'w.verplichtveld', 'w.postcode', 'w.hoofdletters', 'w.geldig', 'w.verloopdatum', 'w.doorsturen', 'w.personeelsnummer', 'w.bereikbaar',
  'w.reageren', 'w.groet', 'w.onderwerp', 'w.beste', 'w.nalezen', 'w.boodschap', 'w.noemen', 'w.account', 'w.gebruikersnaam', 'w.inlogcode',
  'w.wijzigen', 'w.onlinezetten', 'w.wissen', 'w.bestand', 'w.update', 'w.installeren',
  // Portie 4, maatschappij, buurt en klanten:
  'w.gezellig', 'w.socialemedia', 'w.grapje', 'w.lidworden', 'w.onderhandelen', 'w.verkiezing', 'w.gemeenteraad', 'w.stempas', 'w.burgemeester', 'w.advocaat',
  'w.kennismaken', 'w.overlast', 'w.vrijwilligerswerk', 'w.aanspreken', 'w.verdwalen', 'w.vandaagnog', 'w.excuses', 'w.ontevreden', 'w.agressief',
  // Portie 5, afronden, baanverlies, ploegen, samenwerken en tijd:
  'w.rusttijd', 'w.werkdag', 'w.achterelkaar', 'w.overdracht', 'w.aflossen', 'w.werkloos', 'w.ontslagnemen', 'w.opzeggen', 'w.uitschrijven', 'w.baan', 'w.bijwerken',
  'w.missen', 'w.rustig', 'w.inwerken', 'w.stap', 'w.materiaal', 'w.nakijken', 'w.afmelden', 'w.overdoen', 'w.vergeten', 'w.achterlaten',
  // Portie 6, de rest: praten, feedback, solliciteren, veiligheid en dieren:
  'w.lichaamstaal', 'w.gebaar', 'w.oplossen', 'w.bespreken', 'w.aanspreekbaar', 'w.perongeluk', 'w.beschermen', 'w.voorkomen', 'w.veiligheid', 'w.alleenpersoneel',
  'w.zuurstof', 'w.beoordelingsgesprek', 'w.voorgezien', 'w.referentie', 'w.contactpersoon', 'w.bijrijder', 'w.dierziekte', 'w.eetlust', 'w.lusteloos',
  // "Weer en werk" (u.weather, 19 December 2026, src/pictures/weather): feelings, states and outcomes of the
  // weather, one plain scene each next to the gloss.
  'w.dorst', 'w.zonnesteek', 'w.vriezen', 'w.gladheid', 'w.schuilen', 'w.codeoranje', 'w.doorgaan', 'w.afgelast',
  // Round 7 (the owner, 21 December 2026: "woordkaarten die wel een tekening kunnen gebruiken, ook als
  // het niet direct van meerwaarde is maar niet tot verwarring leidt"; src/pictures/beeld2):
  // tijd:
  'w.zometeen', 'w.vanmiddag', 'w.vanavond', 'w.morgenvroeg', 'w.binnenkort', 'w.volgendemaand', 'w.geleden', 'w.opnieuw', 'w.alslaatste', 'w.parttime', 'w.fulltime', 'w.rustdag', 'w.seizoen', 'w.rijtijd', 'w.proeftijd', 'w.opzegtermijn',
  // hoeveelheid en vergelijken:
  'w.groter', 'w.kleiner', 'w.sneller', 'w.netzo', 'w.minder', 'w.hetzelfde', 'w.aantal', 'w.compleet', 'w.totaal',
  // geld en de loonstrook:
  'w.bedrag', 'w.minimumloon', 'w.nabetaling', 'w.tekort', 'w.eindafrekening', 'w.loonsverhoging', 'w.inkomen', 'w.kosten', 'w.reiskosten', 'w.stagevergoeding', 'w.inhouden',
  // lenen, schulden en vaste lasten:
  'w.lening', 'w.lenen', 'w.rente', 'w.terugbetalen', 'w.teruggave', 'w.achterafbetalen', 'w.betalingsregeling', 'w.achterstand', 'w.abonnement', 'w.vastelasten', 'w.garantie', 'w.premie',
  // papieren en gegevens:
  'w.werkvergunning', 'w.verklaring', 'w.beschrijving', 'w.bewijs', 'w.gegevens', 'w.klantgegevens', 'w.afkorting', 'w.pictogram', 'w.batch',
  // controle en privacy:
  'w.controle', 'w.controleren', 'w.toestemming', 'w.privacy', 'w.geheim', 'w.hygiene', 'w.verdacht', 'w.anoniem', 'w.opdracht',
  // school, loopbaan en de rest:
  'w.bbl', 'w.niveau2', 'w.doorstromen', 'w.verderkomen', 'w.herkansing', 'w.beoordeling', 'w.startkwalificatie', 'w.taalhuis', 'w.aanbod', 'w.afwijzing', 'w.samenwerking', 'w.parlement', 'w.beleefd',
  // "Ouder en werk" (u.parent, 21 December 2026):
  'w.besmettelijk', 'w.beterschap', 'w.studiedag', 'w.meegeven', 'w.meedoen', 'w.ontwikkeling', 'w.schooltijden', 'w.gastouder', 'w.schoolvakantie', 'w.leerplicht',
  // "Feestdagen en geloof" (u.feast, 21 December 2026):
  'w.pinksteren', 'w.hemelvaartsdag', 'w.bevrijdingsdag', 'w.vasten', 'w.suikerfeest', 'w.offerfeest', 'w.stilteruimte', 'w.verjaardagskalender', 'w.alcoholvrij',
  // "De klantmanager" (u.caseworker, 21 December 2026):
  'w.meenemen', 'w.afzeggen', 'w.leerroute', 'w.leerbaarheidstoets', 'w.taalniveau', 'w.plan', 'w.jobcoach', 'w.werkervaringsplek', 'w.proefplaatsing', 'w.bijverdienen', 'w.inkomsten', 'w.samenwonen', 'w.termijn',
  // Daily life (eight units, 23 December 2026):
  'w.wonen', 'w.taal', 'w.hobby', 'w.leeftijd', 'w.broer', 'w.zus', 'w.zoon', 'w.dochter', 'w.gescheiden', 'w.vriend',
  'w.goedkoop',
  'w.januari', 'w.februari', 'w.maart', 'w.april', 'w.mei', 'w.juni', 'w.juli', 'w.augustus', 'w.september', 'w.oktober', 'w.november', 'w.december', 'w.veertig', 'w.vijftig', 'w.zestig', 'w.negentig', 'w.honderd', 'w.duizend',
  'w.allergisch', 'w.verwijzing', 'w.specialist', 'w.bevallen', 'w.kraamzorg', 'w.consultatiebureau',
  'w.wachtlijst', 'w.verhuurder', 'w.huurverhoging', 'w.termijnbedrag', 'w.verbruik', 'w.zuinig',
  'w.digid', 'w.activeren', 'w.activeringscode', 'w.machtigen', 'w.berichtenbox', 'w.kwartaal', 'w.schatten', 'w.stopzetten',
  'w.verbieden', 'w.maatschappelijkwerker', 'w.opvang', 'w.scheiding', 'w.steunen',
  'w.binnenblijven', 'w.evacueren', 'w.ramp', 'w.houdbaar',
  'w.aansprakelijkheidsverzekering', // the umbrella over a broken television (l.breaking, 28 December 2026)
];

describe('memory pictures', () => {
  it('the hard words have one, and each has its drawing', async () => {
    const hooks = allWords.filter((w) => w.picture === 'hook').map((w) => w.id);
    expect(new Set(hooks)).toEqual(new Set(HOOKS));
    const words = (await import('../src/pictures/words')).default as Record<string, unknown>;
    for (const id of HOOKS) expect(words[id], id).toBeDefined();
  });

  it('show on the intro card, but do not identify the word', () => {
    const w = allWords.find((x) => x.id === 'w.borg')!;
    expect(introPicture(w)).toBe(true);
    expect(hasPicture(w)).toBe(false);
    const abstract = allWords.find((x) => x.id === 'w.recht')!;
    expect(introPicture(abstract)).toBe(false);
    const helm = allWords.find((x) => x.id === 'w.helm')!;
    expect(introPicture(helm) && hasPicture(helm)).toBe(true);
  });

  it('never stand as a picture in a choice or a match', () => {
    for (const id of ['l.housing', 'l.payslip', 'l.leave', 'l.illness', 'l.backtowork', 'l.howto', 'l.onoff', 'l.power', 'l.stagedays', 'l.themepark', 'l.extra', 'l.rights', 'l.shelves', 'l.fifo',
      'l.pronouns', 'l.mustcan', 'l.mustmay', 'l.listen', 'l.clear', 'l.order', 'l.yesterday', 'l.notyet', 'l.calm']) {
      const { lesson } = findLesson(id)!;
      for (const seed of [1, 2, 3, 7, 42]) {
        for (const ex of buildLesson(lesson, { review: false, seed })) {
          if (ex.kind === 'dutch' && !ex.textOnly) for (const o of ex.options) expect(HOOKS, `${id} ${seed}`).not.toContain(o.id);
          if (ex.kind === 'match' && 'pictures' in ex && ex.pictures) for (const p of ex.words) expect(HOOKS).not.toContain(p.id);
        }
      }
    }
  });

  it('the intro card of a hard word shows its memory picture', async () => {
    const { IntroCard } = await import('../src/components/Exercises');
    const card = (id: string) => renderToStaticMarkup(createElement(IntroCard as never, { ex: { kind: 'intro', word: allWords.find((x) => x.id === id)! }, onAnswer: () => {} } as never));
    expect(card('w.bruto')).not.toContain('intro-word-only');
    expect(card('w.recht')).toContain('intro-word-only');
  });
});
