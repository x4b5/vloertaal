import type { CultureTranslation } from '../culture/types';

/** Sayings and expressions (src/content/sayings.ts): the unit, its tips, and the sayings in later lessons. */
const t: CultureTranslation = {
  ui: {
    sayingBadge: 'Como se diz',
    tagSaying: 'Expressão',
    literally: 'À letra:',
    itMeans: 'Quer dizer:',
  },
  gloss: {
    'u.sayings': 'Expressões e ditados',
    'l.easy': 'Quando o trabalho corre bem',
    'w.eitje': 'muito fácil',
    'w.eitje.lit': 'um ovinho',
    'w.alseentrein': 'muito bem, sem problemas',
    'w.alseentrein.lit': 'como um comboio',
    'w.mouwen': 'pôr mãos à obra, começar a trabalhar a sério',
    'w.mouwen.lit': 'as mãos para fora das mangas',
    'w.handje': 'ajudar um pouco',
    'w.handje.lit': 'ajudar com uma mãozinha',
    'w.knie': 'saber fazer bem uma coisa',
    'w.knie.lit': 'ter debaixo do joelho',
    'w.bakker': 'feito, resolvido',
    'w.bakker.lit': 'para o padeiro',
    's.easy.1': 'Esse trabalhinho é muito fácil.',
    's.easy.2': 'O trabalho está a correr muito bem.',
    's.easy.3': 'Vamos, mãos à obra.',
    'c.easy.q': 'Podes dar uma ajudinha?',
    'c.easy.a': 'Sim, claro, já vou.',
    'c.easy.a.why': '"Een handje helpen" é pedir ajuda: um sim e ir lá.',
    'l.plain': 'Dizer as coisas como são',
    'w.aandebel': 'avisar os outros de que alguma coisa está mal',
    'w.aandebel.lit': 'puxar a campainha',
    'w.tandvlees': 'estar muito cansado',
    'w.tandvlees.lit': 'andar sobre as gengivas',
    'w.deur': 'dizer logo, sem grandes rodeios',
    'w.deur.lit': 'cair dentro de casa com a porta',
    'w.blad': 'dizer com franqueza o que se pensa',
    'w.blad.lit': 'não pôr uma folha à frente da boca',
    'w.pijpenstelen': 'está a chover muito',
    'w.pijpenstelen.lit': 'está a chover tubos de cachimbo',
    'w.hart': 'palavras amigas que dão coragem',
    'w.hart.lit': 'um coração debaixo do cinto',
    's.plain.1': 'Avisa se não for seguro.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    's.plain.2': { m: 'Estou mesmo muito cansado.', f: 'Estou mesmo muito cansada.', x: 'Sinto mesmo um cansaço enorme.' }, // nieuw, nalezen // nagelezen AI 15 dec
    's.plain.3': 'Vou direto ao assunto.',
    'c.plain.q': 'Está a chover muito!',
    'c.plain.a': 'Então hoje vou de autocarro.',
    'c.plain.a.why': 'Chuva muito forte: no autocarro não te molhas.',
    'c.easy': 'Expressões: as palavras querem dizer outra coisa',
    'c.easy.b': 'Aqui, as pessoas usam muitas vezes expressões, também no trabalho. As palavras dizem uma coisa, mas querem dizer outra. "Een eitje" é um ovinho, mas quer dizer: muito fácil. Não precisas de usar expressões. Não percebes uma expressão? Então pergunta simplesmente o que quer dizer.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.easy.p': 'O que queres dizer com isso?',
    'c.easy.s': 'O teu colega olha para a tarefa nova e diz: "Dat is een eitje!" O que quer ele dizer?',
    'c.easy.o1': 'A tarefa é muito fácil.',
    'c.easy.o2': 'Ele quer comer um ovo.',
    'c.easy.o3': 'A tarefa é muito difícil.',
    'c.easy.w': '"Een eitje" quer dizer: muito fácil. O teu colega acha que a tarefa vai ser rápida.',
    'c.plain': 'Dizer as coisas às claras',
    'c.plain.b': 'Os colegas nos Países Baixos dizem muitas vezes diretamente o que pensam. Às vezes começam com uma expressão: "Ik neem geen blad voor de mond." Quer dizer: vou dizer com franqueza o que penso. Não é por mal. Tu também podes dizer com franqueza o que pensas, com calma.',
    'c.plain.p': 'Posso dizer com franqueza o que penso?',
    'c.plain.s': 'A tua chefe diz: "Ik neem geen blad voor de mond." O que quer ela dizer?',
    'c.plain.o1': 'Ela vai dizer com franqueza o que pensa.',
    'c.plain.o2': 'Ela não quer falar.',
    'c.plain.o3': 'Ela está a comer uma folha.',
    'c.plain.w': '"Geen blad voor de mond nemen" quer dizer: dizer com franqueza e diretamente o que se pensa. Muitos neerlandeses acham isso normal no trabalho.',
    'zg.zeil.lit': 'Ficas com um olhinho na vela?',
    'zg.zeil.m': 'Vais vigiar para que tudo corra bem e em segurança?',
    'zg.zeil.s': 'A tua chefe tem de sair um momento. Ela diz: "Hou je een oogje in het zeil?" O que quer ela dizer?',
    'zg.zeil.o1': "Fica de vigia enquanto ela não está.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken) // nagelezen AI 22 nov
    'zg.zeil.o2': 'Vai ver um barco.',
    'zg.zeil.o3': 'Fecha os olhos um momento.',
    'zg.zeil.w': '"Een oogje in het zeil houden" quer dizer: estar atento para que tudo corra bem. Não sabes o que tens de vigiar? Pergunta-lhe antes de ela sair.',
    'zg.lekker.lit': 'Não me sinto saboroso.',
    'zg.lekker.m': 'Sinto-me um pouco mal.',
    'zg.lekker.s': 'Um colega liga-te de manhã: "Ik voel me niet lekker." O que quer ele dizer?',
    'zg.lekker.o1': 'Ele sente-se doente.',
    'zg.lekker.o2': 'Ele não gostou do pequeno-almoço.',
    'zg.lekker.o3': 'Ele está muito contente.',
    'zg.lekker.w': '"Lekker" também se diz da comida, mas aqui "niet lekker" quer dizer: um pouco doente. Tu também o podes dizer quando avisas que estás doente.',
    'zg.batterij.lit': 'Vou carregar a minha bateria.',
    'zg.batterij.m': 'Vou descansar, para voltar a ter energia.',
    'zg.batterij.s': 'Antes dos dias livres, a tua colega diz: "Ik ga even mijn batterij opladen." O que quer ela dizer?',
    'zg.batterij.o1': 'Ela vai descansar.',
    'zg.batterij.o2': 'O telemóvel dela está sem bateria.',
    'zg.batterij.o3': 'Ela vai fazer horas extra.',
    'zg.batterij.w': 'Nesta expressão as pessoas são como telemóveis: depois de descansar voltas a ter energia. Os dias livres servem para isso.',
    'zg.pluis.lit': 'Uma coisa não está fofa.',
    'zg.pluis.m': 'Há alguma coisa errada, ou em que não se pode confiar.',
    'zg.pluis.s': 'Falas a um amigo de um trabalho: sem contrato, pagam em dinheiro e tens de entregar o passaporte. O teu amigo diz: "Er is iets niet pluis." O que quer ele dizer?',
    'zg.pluis.o1': 'Há alguma coisa errada neste trabalho.',
    'zg.pluis.o2': 'O trabalho é suave e agradável.',
    'zg.pluis.o3': 'Tens de comprar roupa nova.',
    'zg.pluis.w': '"Niet pluis" quer dizer: não está bem, não se pode confiar. Não ter contrato e entregar o passaporte são sinais de alarme.',
    'zg.oefening.lit': 'A prática dá à luz a arte.',
    'zg.oefening.m': 'Quem pratica muito fica bom nisso.',
    'zg.oefening.s': 'Achas o curso difícil. A tua professora diz: "Oefening baart kunst." O que quer ela dizer?',
    'zg.oefening.o1': 'Continua a praticar, e vais fazer cada vez melhor.',
    'zg.oefening.o2': 'Tens de ir a uma aula de arte.',
    'zg.oefening.o3': 'Para, é difícil demais para ti.',
    'zg.oefening.w': 'Este é um provérbio: com prática ficas melhor. Também é verdade para aprender neerlandês.',
    'zg.zwartwit.lit': "Garante que o tens preto no branco.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken)
    'zg.zwartwit.m': "Garante que o tens em papel, por escrito.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken)
    'zg.zwartwit.s': 'O teu patrão promete-te um salário mais alto. A tua colega diz: "Zorg dat je het zwart op wit hebt." O que quer ela dizer?',
    'zg.zwartwit.o1': 'Pede a promessa por escrito.',
    'zg.zwartwit.o2': 'Pede papel preto e branco.',
    'zg.zwartwit.o3': 'Não peças nada.',
    'zg.zwartwit.w': 'Uma coisa por escrito é uma prova. Para o salário, as horas e o teu contrato, pede tudo "zwart op wit".',
    'zg.temooi.lit': 'Isso é bonito demais para ser verdade.',
    'zg.temooi.m': 'Parece tão bom que provavelmente não é verdade.',
    'zg.temooi.s': 'Recebes uma mensagem: "Ganhaste 1000 euros! Envia os teus dados bancários." A tua vizinha diz: "Dat is te mooi om waar te zijn." O que quer ela dizer?',
    'zg.temooi.o1': 'Provavelmente é uma burla.',
    'zg.temooi.o2': 'Tens sorte: envia os dados depressa.',
    'zg.temooi.o3': 'A mensagem é muito bonita.',
    'zg.temooi.w': 'Ofertas que parecem boas demais são muitas vezes burlas. Nunca envies os teus dados bancários.',
    'zg.haast.lit': 'A pressa apressada raramente é boa.',
    'zg.haast.m': 'Quando tens pressa, muitas vezes as coisas correm mal.',
    'zg.haast.s': 'Vais chegar tarde e queres passar de bicicleta com o semáforo vermelho. O teu colega diz: "Haastige spoed is zelden goed." O que quer ele dizer?',
    'zg.haast.o1': 'Não tenhas pressa: não é seguro.',
    'zg.haast.o2': 'Anda mais depressa de bicicleta.',
    'zg.haast.o3': 'Da próxima vez vai de comboio.',
    'zg.haast.w': 'Este provérbio quer dizer: a pressa muitas vezes acaba mal. Mais vale chegar uns minutos tarde do que ter um acidente.',
    'zg.waagt.lit': 'Quem não arrisca não ganha.',
    'zg.waagt.m': 'Tens de tentar, senão nunca vais conseguir.',
    'zg.waagt.s': 'Vês uma oferta de emprego, mas achas que o teu neerlandês não é bom o suficiente. A tua orientadora diz: "Wie niet waagt, die niet wint." O que quer ela dizer?',
    'zg.waagt.o1': 'Candidata-te: só podes ficar com o emprego se tentares.',
    'zg.waagt.o2': 'Não te candidates a este emprego.',
    'zg.waagt.o3': 'Tens de jogar um jogo para ganhar.',
    'zg.waagt.w': 'Este provérbio diz-te para tentares. Candidatares-te custa pouco, e aprendes alguma coisa com cada tentativa.',
    'zg.koning.lit': 'O cliente é rei.',
    'zg.koning.m': 'O cliente é muito importante: ajuda-o bem e com simpatia.',
    'zg.koning.s': 'Um cliente é um pouco antipático. O teu chefe diz: "De klant is koning." O que quer ele dizer?',
    'zg.koning.o1': 'Trata o cliente com simpatia e ajuda-o bem.',
    'zg.koning.o2': 'O cliente é um rei a sério.',
    'zg.koning.o3': 'Pede ao cliente para sair.',
    'zg.koning.w': 'Numa loja o cliente vem primeiro, por isso manténs a educação. Um cliente é malcriado ou faz ameaças? Então chama o teu chefe.',
    'zg.tijdgeld.lit': 'Tempo é dinheiro.',
    'zg.tijdgeld.m': 'O tempo é valioso: não o desperdices.',
    'zg.tijdgeld.s': 'O teu patrão quer o camião carregado depressa. Ele diz: "Tijd is geld." O que quer ele dizer?',
    'zg.tijdgeld.o1': "Trabalha depressa, não percas tempo.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken) // nagelezen AI 22 nov
    'zg.tijdgeld.o2': 'Recebes dinheiro por chegares tarde.',
    'zg.tijdgeld.o3': 'O relógio é muito caro.',
    'zg.tijdgeld.w': 'Esta expressão quer dizer que o tempo é valioso. Nunca é uma razão para trabalho perigoso ou horas sem pagamento.',
    'zg.eindjes.lit': 'É difícil atar as pontinhas umas às outras.',
    'zg.eindjes.m': 'É difícil pagar tudo com o dinheiro que tens.',
    'zg.eindjes.s': 'Uma colega diz: "Het is moeilijk om de eindjes aan elkaar te knopen." O que quer ela dizer?',
    'zg.eindjes.o1': 'Ela tem pouco dinheiro para tudo.',
    'zg.eindjes.o2': 'Ela não consegue atar os sapatos.',
    'zg.eindjes.o3': 'Ela está a aprender a costurar.',
    'zg.eindjes.w': 'Muitas pessoas conhecem isto. Problemas de dinheiro? Pede ajuda cedo, por exemplo no teu município (gemeente).',
    // The four new lessons of 4 December 2026 (laatste werkdag, foto, two lessons of sayings).
    'l.busyday': "Quando há muito trabalho", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje': "trabalhar um pouco mais depressa", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje.lit': "pôr mais um dentinho (de uma engrenagem)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand': "ficar fora de controlo", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand.lit': "andar para fora da mão", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen': "adaptar-se depressa a algo novo", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen.lit': "mudar de velocidade depressa", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes': "correr bem, sem problemas", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes.lit': "andar sobre rodinhas", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes': "trabalhar o menos possível", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes.lit': "tirar-lhe as beirinhas a andar", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond': "trabalhar dia e noite, sem parar", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond.lit': "trabalhar o relógio à volta", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.1': "Temos de trabalhar um pouco mais depressa.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.2': "Isto está a ficar fora de controlo. Preciso de ajuda.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.3': "Felizmente está tudo a correr bem outra vez.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.q': "O planeamento mudou. Consegues adaptar-te depressa?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a': "Sim, claro. O que tenho de fazer primeiro agora?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday': "Expressões para quando há muito trabalho", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.b': "Quando há muito trabalho, ouves muitas vezes expressões sobre velocidade. \"Een tandje bijzetten\" quer dizer: trabalhar um pouco mais depressa. \"Het loopt uit de hand\" quer dizer: está a ficar fora de controlo. É demasiado para ti? Diz a tempo. Trabalhar mais depressa nunca pode tornar o trabalho menos seguro.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.p': "Está a ficar demais. Podes ajudar-me?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.s': "A tua chefe diz: \"We moeten een tandje bijzetten.\" O que quer ela dizer?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o1': "Temos de ir um pouco mais depressa.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o2': "Temos de reparar uma máquina.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o3': "Podemos ir mais cedo para casa.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.w': "\"Een tandje bijzetten\" vem provavelmente das engrenagens de uma máquina ou de uma bicicleta. Quer dizer: ir um pouco mais depressa.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a.why': "Aceitas a mudança, e perguntas o que vem primeiro.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.oops': "Quando alguma coisa corre mal", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje': "cometer um pequeno erro", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje.lit': "deixar cair um pontinho", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand': "vamos esquecer, está perdoado", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand.lit': "areia por cima", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand': "ser descoberto (uma mentira ou um truque)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand.lit': "cair através do cesto", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen': "falar juntos para encontrar uma solução", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen.lit': "pôr as cabeças juntas", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje': "fazer mais do que te é permitido", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje.lit': "sair do teu livrinho", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen': "arrumar uma confusão (muitas vezes feita por outra pessoa)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen.lit': "tirar entulho", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.1': "Desculpa, cometi um pequeno erro.", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.2': "Vamos falar juntos para encontrar uma solução.", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.3': "Não sou eu que decido isso. Isso seria mais do que me é permitido fazer.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.q': "Correu bem. Vamos esquecer isso!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a': { m: "Obrigado. Da próxima vez presto mais atenção.", f: "Obrigada. Da próxima vez presto mais atenção.", x: "Agradeço. Da próxima vez presto mais atenção." }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops': "Depois de um erro: \"zand erover\"", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.b': "Toda a gente comete erros no trabalho. Diz logo, e pede desculpa. Muitas vezes a resposta é uma expressão: \"Zand erover.\" Quer dizer: está perdoado, vamos esquecer. \"Een steekje laten vallen\" quer dizer: cometer um pequeno erro. Aqui, não precisas de ter vergonha de um erro. Escondê-lo é pior.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.p': "Desculpa, o erro foi meu.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.s': "Cometeste um erro e pediste desculpa. A tua chefe diz: \"Zand erover.\" O que quer ela dizer?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o1': "Está perdoado, vamos esquecer.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o2': "Tens de varrer o chão.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o3': "Ela ainda está zangada contigo.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.w': "\"Zand erover\" quer dizer: já não falamos sobre isso. O teu erro está perdoado.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a.why': "Agradeces, e prometes prestar mais atenção.", // nieuw, nalezen // nagelezen AI 15 dec
  },
};
export default t;
