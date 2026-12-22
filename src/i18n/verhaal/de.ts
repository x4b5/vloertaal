import type { CultureTranslation } from '../culture/types';

/** "Het verhaal" in German (src/content/verhaal.ts): the ten parts and the few texts of its screens. */
const t: CultureTranslation = {
  ui: {},
  gloss: {
    'v.u.titel': 'Die Geschichte', // nieuw, nalezen
    'v.u.deel': 'Teil {n} von {m}', // nieuw, nalezen
    'v.u.vorige': 'Letztes Mal', // nieuw, nalezen
    'v.u.morgen': 'Morgen geht die Geschichte weiter.', // nieuw, nalezen
    'v.u.uit': 'Die Geschichte ist zu Ende. Gut gemacht!', // nieuw, nalezen
    'v.u.schrijf': 'Was schreibst du?', // nieuw, nalezen
    'v.1.t': 'Der Zettel', // nieuw, nalezen
    'v.1.1': 'Guten Morgen! Willkommen im Team.', // nieuw, nalezen
    'v.1.2': 'Das ist dein Spind, Nummer sieben.', // nieuw, nalezen
    'v.1.3': 'Willkommen! Schau morgen in die Kantine.', // nieuw, nalezen
    'v.1.4': 'Ein Zettel? Wer hat das geschrieben?', // nieuw, nalezen
    'v.1.a': 'Ich weiß es nicht.', // nieuw, nalezen
    'v.1.b': 'Bis morgen.', // nieuw, nalezen
    'v.1.c': 'Nein, danke.', // nieuw, nalezen
    'v.1.r': 'Spannend! Morgen schauen wir in die Kantine.', // nieuw, nalezen
    'v.2.t': 'Der Kaffee', // nieuw, nalezen
    'v.2.1': 'Schau, auf dem Tisch steht eine Tasse.', // nieuw, nalezen
    'v.2.2': 'Das ist für dich. Schönen Tag!', // nieuw, nalezen
    'v.2.3': 'Ist dieser Kaffee für dich?', // nieuw, nalezen
    'v.2.a': 'Nein, es ist Montag.', // nieuw, nalezen
    'v.2.b': 'Ja, der ist für mich.', // nieuw, nalezen
    'v.2.c': 'Ja, ich komme morgen.', // nieuw, nalezen
    'v.2.r': 'Der Kaffee ist noch warm. Wer war gerade hier?', // nieuw, nalezen
    'v.3.t': 'Ist es Bram?', // nieuw, nalezen
    'v.3.1': 'Ich glaube, es ist Bram.', // nieuw, nalezen
    'v.3.2': 'Ich? Nein, ich schreibe nie Zettel.', // nieuw, nalezen
    'v.3.3': 'Schau, jemand schreibt mit einem blauen Stift.', // nieuw, nalezen
    'v.3.4': 'Hast du einen blauen Stift?', // nieuw, nalezen
    'v.3.a': 'Nein, mein Stift ist schwarz.', // nieuw, nalezen
    'v.3.b': 'Nein, ich fahre mit dem Bus.', // nieuw, nalezen
    'v.3.c': 'Ja, bis fünf Uhr.', // nieuw, nalezen
    'v.3.r': 'Warte! Da liegt ein blauer Stift. Wem gehört der?', // nieuw, nalezen
    'v.4.t': 'Der blaue Stift', // nieuw, nalezen
    'v.4.1': 'He, das ist mein Stift!', // nieuw, nalezen
    'v.4.2': 'Schreibst du die Zettel, Amina?', // nieuw, nalezen
    'v.4.3': 'Nein. Jemand hat meinen Stift ausgeliehen.', // nieuw, nalezen
    'v.4.4': 'Was möchtest du Amina fragen?', // nieuw, nalezen
    'v.4.a': 'Wann ist die Pause?', // nieuw, nalezen
    'v.4.b': 'Wo ist der Ausgang?', // nieuw, nalezen
    'v.4.c': 'Wer hat deinen Stift ausgeliehen?', // nieuw, nalezen
    'v.4.r': 'Amina sagt: jemand mit einer Brille!', // nieuw, nalezen
    'v.5.t': 'Jemand mit einer Brille', // nieuw, nalezen
    'v.5.1': 'Jada, du hast eine Brille!', // nieuw, nalezen
    'v.5.2': 'Das ist eine Schutzbrille. Ich war es nicht.', // nieuw, nalezen
    'v.5.3': 'Komm morgen zur großen Tür. Um zehn Uhr.', // nieuw, nalezen
    'v.5.4': 'Um wie viel Uhr musst du dort sein?', // nieuw, nalezen
    'v.5.a': 'Um zwei Uhr.', // nieuw, nalezen
    'v.5.b': 'Um zehn Uhr.', // nieuw, nalezen
    'v.5.c': 'Um zwölf Uhr.', // nieuw, nalezen
    'v.5.r': 'Gut. Dann komme ich mit dir mit.', // nieuw, nalezen
    'v.6.t': 'An der großen Tür', // nieuw, nalezen
    'v.6.1': 'Es ist zehn Uhr. Ich sehe niemanden.', // nieuw, nalezen
    'v.6.2': 'Was macht ihr hier?', // nieuw, nalezen
    'v.6.3': 'Da steht ein Karton. Gehört der dir?', // nieuw, nalezen
    'v.6.a': 'Ich weiß es nicht. Ich schaue mal.', // nieuw, nalezen
    'v.6.b': 'Ja, ich habe Hunger.', // nieuw, nalezen
    'v.6.c': 'Nein, draußen regnet es.', // nieuw, nalezen
    'v.6.r': 'Schau, dein Name steht auf dem Karton!', // nieuw, nalezen
    'v.7.t': 'Der Karton', // nieuw, nalezen
    'v.7.1': 'Mach den Karton ruhig auf!', // nieuw, nalezen
    'v.7.2': 'Handschuhe! Die sind schön.', // nieuw, nalezen
    'v.7.3': 'Passen sie gut?', // nieuw, nalezen
    'v.7.a': 'Ja, sie kommen morgen.', // nieuw, nalezen
    'v.7.b': 'Nein, es ist Freitag.', // nieuw, nalezen
    'v.7.c': 'Ja, sie passen sehr gut.', // nieuw, nalezen
    'v.7.r': 'Genau richtig? Wer kennt denn deine Größe?', // nieuw, nalezen
    'v.8.t': 'Wer kennt meine Größe?', // nieuw, nalezen
    'v.8.1': 'Henk hat eine Liste mit allen Größen.', // nieuw, nalezen
    'v.8.2': 'Und Henk hat eine Brille!', // nieuw, nalezen
    'v.8.3': 'Da kommt er. Was fragst du Henk?', // nieuw, nalezen
    'v.8.a': 'Bist du auch neu, Henk?', // nieuw, nalezen
    'v.8.b': 'Schreibst du die Zettel, Henk?', // nieuw, nalezen
    'v.8.c': 'Wo ist der Bus, Henk?', // nieuw, nalezen
    'v.8.r': 'Komm morgen früh. Dann erzähle ich alles.', // nieuw, nalezen
    'v.9.t': 'Die Geschichte von Henk', // nieuw, nalezen
    'v.9.1': 'Ja, ich schreibe die Zettel.', // nieuw, nalezen
    'v.9.2': 'Vor dreißig Jahren war ich hier neu.', // nieuw, nalezen
    'v.9.3': 'Niemand hat mit mir geredet. Das war schwer.', // nieuw, nalezen
    'v.9.4': 'Dann bekam ich einen Zettel von einem Kollegen.', // nieuw, nalezen
    'v.9.a': 'Wie schön. Danke, Henk.', // nieuw, nalezen
    'v.9.b': 'Wie schade. Ich habe keine Zeit.', // nieuw, nalezen
    'v.9.c': 'Wie teuer. Nein, danke.', // nieuw, nalezen
    'v.9.r': 'Morgen kommt hier jemand Neues. Hilfst du mir?', // nieuw, nalezen
    'v.10.t': 'Dein Zettel', // nieuw, nalezen
    'v.10.1': 'Heute fängt Sara an. Sie ist neu.', // nieuw, nalezen
    'v.10.2': 'Hier ist der blaue Stift.', // nieuw, nalezen
    'v.10.3': 'Schreibst du heute den Zettel?', // nieuw, nalezen
    'v.10.a': 'Tut mir leid! Ich kann morgen nicht.', // nieuw, nalezen
    'v.10.b': 'Vorsicht! Der Boden ist nass.', // nieuw, nalezen
    'v.10.c': 'Willkommen! Schau morgen in die Kantine.', // nieuw, nalezen
    'v.10.r': 'Sehr gut! Jetzt schreibst du die Zettel.', // nieuw, nalezen
  },
};

export default t;
