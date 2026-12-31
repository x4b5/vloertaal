import type { CultureTranslation } from '../culture/types';

/** "Het verhaal" in Portuguese (src/content/verhaal.ts): the ten parts and the few texts of its screens. */
const t: CultureTranslation = {
  ui: {},
  gloss: {
    'v.u.titel': 'A história', // nieuw, nalezen
    'v.u.deel': 'Parte {n} de {m}', // nieuw, nalezen
    'v.u.vorige': 'Da última vez', // nieuw, nalezen
    'v.u.morgen': 'Amanhã a história continua.', // nieuw, nalezen
    'v.u.uit': 'A história acabou. Muito bem!', // nieuw, nalezen
    'v.u.schrijf': 'O que escreves?', // nieuw, nalezen
    'v.1.t': 'O bilhete', // nieuw, nalezen
    'v.1.1': 'Bom dia! Damos-te as boas-vindas à equipa.', // nieuw, nalezen
    'v.1.2': 'Este é o teu cacifo, o número sete.', // nieuw, nalezen
    'v.1.3': 'Olá! Vai ver à cantina amanhã.', // nieuw, nalezen
    'v.1.4': 'Um bilhete? Quem escreveu isso?', // nieuw, nalezen
    'v.1.a': 'Não sei.', // nieuw, nalezen
    'v.1.b': 'Até amanhã.', // nieuw, nalezen
    'v.1.c': { m: 'Não, obrigado.', f: 'Não, obrigada.' }, // nieuw, nalezen
    'v.1.r': 'Que emoção! Amanhã vamos ver à cantina.', // nieuw, nalezen
    'v.2.t': 'O café', // nieuw, nalezen
    'v.2.1': 'Olha, está uma chávena na mesa.', // nieuw, nalezen
    'v.2.2': 'Isto é para ti. Tem um bom dia!', // nieuw, nalezen
    'v.2.3': 'Este café é para ti?', // nieuw, nalezen
    'v.2.a': 'Não, é segunda-feira.', // nieuw, nalezen
    'v.2.b': 'Sim, este é para mim.', // nieuw, nalezen
    'v.2.c': 'Sim, venho amanhã.', // nieuw, nalezen
    'v.2.r': 'O café ainda está quente. Quem esteve aqui agora mesmo?', // nieuw, nalezen
    'v.3.t': 'É o Bram?', // nieuw, nalezen
    'v.3.1': 'Acho que é o Bram.', // nieuw, nalezen
    'v.3.2': 'Eu? Não, eu nunca escrevo bilhetes.', // nieuw, nalezen
    'v.3.3': 'Olha, alguém escreve com uma caneta azul.', // nieuw, nalezen
    'v.3.4': 'Tens uma caneta azul?', // nieuw, nalezen
    'v.3.a': 'Não, a minha caneta é preta.', // nieuw, nalezen
    'v.3.b': 'Não, vou de autocarro.', // nieuw, nalezen
    'v.3.c': 'Sim, até às cinco.', // nieuw, nalezen
    'v.3.r': 'Espera! Está ali uma caneta azul. De quem é?', // nieuw, nalezen
    'v.4.t': 'A caneta azul', // nieuw, nalezen
    'v.4.1': 'Ei, essa é a minha caneta!', // nieuw, nalezen
    'v.4.2': 'És tu que escreves os bilhetes, Amina?', // nieuw, nalezen
    'v.4.3': 'Não. Alguém me pediu a caneta emprestada.', // nieuw, nalezen
    'v.4.4': 'O que queres perguntar à Amina?', // nieuw, nalezen
    'v.4.a': 'A que horas é a pausa?', // nieuw, nalezen
    'v.4.b': 'Onde é a saída?', // nieuw, nalezen
    'v.4.c': 'Quem te pediu a caneta emprestada?', // nieuw, nalezen
    'v.4.r': 'A Amina diz: alguém de óculos!', // nieuw, nalezen
    'v.5.t': 'Alguém de óculos', // nieuw, nalezen
    'v.5.1': 'Jada, tu tens óculos!', // nieuw, nalezen
    'v.5.2': 'Estes são óculos de proteção. Não fui eu.', // nieuw, nalezen
    'v.5.3': 'Vem amanhã à porta grande. Às dez horas.', // nieuw, nalezen
    'v.5.4': 'A que horas tens de estar lá?', // nieuw, nalezen
    'v.5.a': 'Às duas horas.', // nieuw, nalezen
    'v.5.b': 'Às dez horas.', // nieuw, nalezen
    'v.5.c': 'Ao meio-dia.', // nieuw, nalezen
    'v.5.r': 'Está bem. Então vou contigo.', // nieuw, nalezen
    'v.6.t': 'À porta grande', // nieuw, nalezen
    'v.6.1': 'São dez horas. Não vejo ninguém.', // nieuw, nalezen
    'v.6.2': 'O que estão a fazer aqui?', // nieuw, nalezen
    'v.6.3': 'Está aqui uma caixa. É tua?', // nieuw, nalezen
    'v.6.a': 'Não sei. Vou ver.', // nieuw, nalezen
    'v.6.b': 'Sim, tenho fome.', // nieuw, nalezen
    'v.6.c': 'Não, está a chover lá fora.', // nieuw, nalezen
    'v.6.r': 'Olha, o teu nome está na caixa!', // nieuw, nalezen
    'v.7.t': 'A caixa', // nieuw, nalezen
    'v.7.1': 'Vá, abre a caixa!', // nieuw, nalezen
    'v.7.2': 'Luvas! São bonitas.', // nieuw, nalezen
    'v.7.3': 'Ficam-te bem?', // nieuw, nalezen
    'v.7.a': 'Sim, vêm amanhã.', // nieuw, nalezen
    'v.7.b': 'Não, é sexta-feira.', // nieuw, nalezen
    'v.7.c': 'Sim, ficam-me muito bem.', // nieuw, nalezen
    'v.7.r': 'Mesmo à medida? Então quem sabe o teu tamanho?', // nieuw, nalezen
    'v.8.t': 'Quem sabe o meu tamanho?', // nieuw, nalezen
    'v.8.1': 'O Henk tem uma lista com todos os tamanhos.', // nieuw, nalezen
    'v.8.2': 'E o Henk tem óculos!', // nieuw, nalezen
    'v.8.3': 'Aí vem ele. O que perguntas ao Henk?', // nieuw, nalezen
    'v.8.a': 'Também és novo, Henk?', // nieuw, nalezen
    'v.8.b': 'És tu que escreves os bilhetes, Henk?', // nieuw, nalezen
    'v.8.c': 'Onde está o autocarro, Henk?', // nieuw, nalezen
    'v.8.r': 'Vem amanhã cedo. Então conto tudo.', // nieuw, nalezen
    'v.9.t': 'A história do Henk', // nieuw, nalezen
    'v.9.1': 'Sim, sou eu que escrevo os bilhetes.', // nieuw, nalezen
    'v.9.2': 'Há trinta anos eu era novo aqui.', // nieuw, nalezen
    'v.9.3': 'Ninguém falava comigo. Foi difícil.', // nieuw, nalezen
    'v.9.4': 'Então recebi um bilhete de um colega.', // nieuw, nalezen
    'v.9.a': { m: 'Que bonito. Obrigado, Henk.', f: 'Que bonito. Obrigada, Henk.' }, // nieuw, nalezen
    'v.9.b': 'Que pena. Não tenho tempo.', // nieuw, nalezen
    'v.9.c': { m: 'Que caro. Não, obrigado.', f: 'Que caro. Não, obrigada.' }, // nieuw, nalezen
    'v.9.r': 'Amanhã vem alguém novo. Ajudas-me?', // nieuw, nalezen
    'v.10.t': 'O teu bilhete', // nieuw, nalezen
    'v.10.1': 'Hoje começa a Sara. Ela é nova.', // nieuw, nalezen
    'v.10.2': 'Aqui está a caneta azul.', // nieuw, nalezen
    'v.10.3': 'Escreves tu o bilhete hoje?', // nieuw, nalezen
    'v.10.a': 'Desculpa! Amanhã não posso.', // nieuw, nalezen
    'v.10.b': 'Cuidado! O chão está molhado.', // nieuw, nalezen
    'v.10.c': 'Olá! Vai ver à cantina amanhã.', // nieuw, nalezen
    'v.10.r': 'Muito bem! Agora és tu que escreves os bilhetes.', // nieuw, nalezen
  },
};

export default t;
