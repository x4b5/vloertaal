import type { CultureTranslation } from '../culture/types';

/** "Het verhaal" in French (src/content/verhaal.ts): the ten parts and the few texts of its screens. */
const t: CultureTranslation = {
  ui: {},
  gloss: {
    'v.u.titel': 'L’histoire', // nieuw, nalezen
    'v.u.deel': 'Partie {n} sur {m}', // nieuw, nalezen
    'v.u.vorige': 'La dernière fois', // nieuw, nalezen
    'v.u.morgen': 'L’histoire continue demain.', // nieuw, nalezen
    'v.u.uit': 'L’histoire est finie. Bravo !', // nieuw, nalezen
    'v.u.schrijf': 'Qu’est-ce que tu écris ?', // nieuw, nalezen
    'v.1.t': 'Le petit mot', // nieuw, nalezen
    'v.1.1': 'Bonjour ! Bienvenue dans l’équipe.', // nieuw, nalezen
    'v.1.2': 'Voici ton casier, le numéro sept.', // nieuw, nalezen
    'v.1.3': 'Bienvenue ! Regarde demain à la cantine.', // nieuw, nalezen
    'v.1.4': 'Un petit mot ? Qui a écrit ça ?', // nieuw, nalezen
    'v.1.a': 'Je ne sais pas.', // nieuw, nalezen
    'v.1.b': 'À demain.', // nieuw, nalezen
    'v.1.c': 'Non, merci.', // nieuw, nalezen
    'v.1.r': 'Quel suspense ! Demain, on regarde à la cantine.', // nieuw, nalezen
    'v.2.t': 'Le café', // nieuw, nalezen
    'v.2.1': 'Regarde, il y a une tasse sur la table.', // nieuw, nalezen
    'v.2.2': 'C’est pour toi. Bonne journée !', // nieuw, nalezen
    'v.2.3': 'Ce café est pour toi ?', // nieuw, nalezen
    'v.2.a': 'Non, on est lundi.', // nieuw, nalezen
    'v.2.b': 'Oui, il est pour moi.', // nieuw, nalezen
    'v.2.c': 'Oui, je viens demain.', // nieuw, nalezen
    'v.2.r': 'Le café est encore chaud. Qui était là à l’instant ?', // nieuw, nalezen
    'v.3.t': 'C’est Bram ?', // nieuw, nalezen
    'v.3.1': 'Je pense que c’est Bram.', // nieuw, nalezen
    'v.3.2': 'Moi ? Non, je n’écris jamais de petits mots.', // nieuw, nalezen
    'v.3.3': 'Regarde, quelqu’un écrit avec un stylo bleu.', // nieuw, nalezen
    'v.3.4': 'Tu as un stylo bleu ?', // nieuw, nalezen
    'v.3.a': 'Non, mon stylo est noir.', // nieuw, nalezen
    'v.3.b': 'Non, je prends le bus.', // nieuw, nalezen
    'v.3.c': 'Oui, jusqu’à cinq heures.', // nieuw, nalezen
    'v.3.r': 'Attends ! Il y a un stylo bleu là-bas. Il est à qui ?', // nieuw, nalezen
    'v.4.t': 'Le stylo bleu', // nieuw, nalezen
    'v.4.1': 'Hé, c’est mon stylo !', // nieuw, nalezen
    'v.4.2': 'C’est toi qui écris les petits mots, Amina ?', // nieuw, nalezen
    'v.4.3': 'Non. Quelqu’un a emprunté mon stylo.', // nieuw, nalezen
    'v.4.4': 'Que veux-tu demander à Amina ?', // nieuw, nalezen
    'v.4.a': 'À quelle heure est la pause ?', // nieuw, nalezen
    'v.4.b': 'Où est la sortie ?', // nieuw, nalezen
    'v.4.c': 'Qui a emprunté ton stylo ?', // nieuw, nalezen
    'v.4.r': 'Amina dit : quelqu’un avec des lunettes !', // nieuw, nalezen
    'v.5.t': 'Quelqu’un avec des lunettes', // nieuw, nalezen
    'v.5.1': 'Jada, tu as des lunettes !', // nieuw, nalezen
    'v.5.2': 'Ce sont des lunettes de sécurité. Ce n’était pas moi.', // nieuw, nalezen
    'v.5.3': 'Viens demain à la grande porte. À dix heures.', // nieuw, nalezen
    'v.5.4': 'À quelle heure dois-tu être là-bas ?', // nieuw, nalezen
    'v.5.a': 'À deux heures.', // nieuw, nalezen
    'v.5.b': 'À dix heures.', // nieuw, nalezen
    'v.5.c': 'À midi.', // nieuw, nalezen
    'v.5.r': 'Bien. Alors je viens avec toi.', // nieuw, nalezen
    'v.6.t': 'À la grande porte', // nieuw, nalezen
    'v.6.1': 'Il est dix heures. Je ne vois personne.', // nieuw, nalezen
    'v.6.2': 'Que faites-vous ici ?', // nieuw, nalezen
    'v.6.3': 'Il y a un carton. Il est à toi ?', // nieuw, nalezen
    'v.6.a': 'Je ne sais pas. Je vais voir.', // nieuw, nalezen
    'v.6.b': 'Oui, j’ai faim.', // nieuw, nalezen
    'v.6.c': 'Non, il pleut dehors.', // nieuw, nalezen
    'v.6.r': 'Regarde, ton nom est sur le carton !', // nieuw, nalezen
    'v.7.t': 'Le carton', // nieuw, nalezen
    'v.7.1': 'Vas-y, ouvre le carton !', // nieuw, nalezen
    'v.7.2': 'Des gants ! Ils sont beaux.', // nieuw, nalezen
    'v.7.3': 'Ils te vont bien ?', // nieuw, nalezen
    'v.7.a': 'Oui, ils viennent demain.', // nieuw, nalezen
    'v.7.b': 'Non, on est vendredi.', // nieuw, nalezen
    'v.7.c': 'Oui, ils me vont très bien.', // nieuw, nalezen
    'v.7.r': 'Pile la bonne taille ? Alors, qui connaît ta taille ?', // nieuw, nalezen
    'v.8.t': 'Qui connaît ma taille ?', // nieuw, nalezen
    'v.8.1': 'Henk a une liste avec toutes les tailles.', // nieuw, nalezen
    'v.8.2': 'Et Henk a des lunettes !', // nieuw, nalezen
    'v.8.3': 'Le voilà. Que demandes-tu à Henk ?', // nieuw, nalezen
    'v.8.a': 'Tu es nouveau aussi, Henk ?', // nieuw, nalezen
    'v.8.b': 'C’est toi qui écris les petits mots, Henk ?', // nieuw, nalezen
    'v.8.c': 'Où est le bus, Henk ?', // nieuw, nalezen
    'v.8.r': 'Viens tôt demain. Alors je raconterai tout.', // nieuw, nalezen
    'v.9.t': 'L’histoire de Henk', // nieuw, nalezen
    'v.9.1': 'Oui, c’est moi qui écris les petits mots.', // nieuw, nalezen
    'v.9.2': 'Il y a trente ans, j’étais nouveau ici.', // nieuw, nalezen
    'v.9.3': 'Personne ne me parlait. C’était difficile.', // nieuw, nalezen
    'v.9.4': 'Puis j’ai reçu un petit mot d’un collègue.', // nieuw, nalezen
    'v.9.a': 'C’est beau. Merci, Henk.', // nieuw, nalezen
    'v.9.b': 'Dommage. Je n’ai pas le temps.', // nieuw, nalezen
    'v.9.c': 'C’est cher. Non, merci.', // nieuw, nalezen
    'v.9.r': 'Demain, quelqu’un de nouveau arrive ici. Tu m’aides ?', // nieuw, nalezen
    'v.10.t': 'Ton petit mot', // nieuw, nalezen
    'v.10.1': 'Sara commence aujourd’hui. Elle est nouvelle.', // nieuw, nalezen
    'v.10.2': 'Voici le stylo bleu.', // nieuw, nalezen
    'v.10.3': 'Tu écris le petit mot aujourd’hui ?', // nieuw, nalezen
    'v.10.a': { m: 'Désolé ! Je ne peux pas demain.', f: 'Désolée ! Je ne peux pas demain.' }, // nieuw, nalezen
    'v.10.b': 'Attention ! Le sol est mouillé.', // nieuw, nalezen
    'v.10.c': 'Bienvenue ! Regarde demain à la cantine.', // nieuw, nalezen
    'v.10.r': 'Très bien ! Maintenant, c’est toi qui écris les petits mots.', // nieuw, nalezen
  },
};

export default t;
