import type { CultureTranslation } from '../culture/types';

/** "Wat kun je nu?" in Portuguese (src/content/kunJeNu.ts): the heading, the note, the coach card's line and
 *  the can-do sentences of all eight themes. */
const t: CultureTranslation = {
  ui: {
    kunJeNu: "O que já consegues fazer?", // nieuw, nalezen // nagelezen AI 28 nov
    kunNote: "O nível ao lado de cada frase é uma orientação, não um nível oficial.", // nieuw, nalezen // nagelezen AI 28 nov
    coachCanDo: "Quantas frases «Consigo…» tens dos temas terminados", // nieuw, nalezen // nagelezen AI 28 nov
    kunLuisteren: "ouvir", // nieuw, nalezen // nagelezen AI 28 nov
    kunSpreken: "falar", // nieuw, nalezen // nagelezen AI 28 nov
    kunLezen: "ler", // nieuw, nalezen // nagelezen AI 28 nov
    kunSchrijven: "escrever", // nieuw, nalezen // nagelezen AI 28 nov
    kunGesprekken: "conversar", // nieuw, nalezen // nagelezen AI 28 nov
  },
  gloss: {
    'kjn.u.firstday.1': "Consigo apresentar-me a um colega.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.firstday.2': "Consigo perguntar a quem me devo apresentar.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.help.1': "Consigo dizer que não percebo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.help.2': "Consigo pedir a alguém que fale mais devagar.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.basis.1': "Consigo perceber e dizer os números até vinte.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.basis.2': "Consigo dizer quem sou e o que tenho.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.basis.3': "Consigo dizer o que tenho de fazer, o que posso e o que quero.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.do.1': "Consigo perceber uma instrução curta, como «Zet het neer».", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.do.2': "Consigo dizer que acabei uma tarefa.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tools.1': "Consigo pedir a alguém que escreva ou me mostre.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tools.2': "Consigo repetir uma instrução para confirmar que percebi.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'kjn.u.tools.3': "Consigo dizer que quero praticar neerlandês.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.1': "Consigo soletrar o meu nome.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.2': "Consigo dizer em que dias posso trabalhar.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.3': "Consigo perceber uma data quando a ouço.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sounds.1': "Consigo distinguir palavras como man e maan.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sounds.2': "Consigo repetir frases curtas com sons difíceis.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safety.1': "Consigo perceber um aviso como «Pas op!».", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safety.2': "Consigo dizer que ainda não aprendi uma coisa.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid" at five lessons (5 December 2026): l.lift and l.nearmiss.
    'kjn.u.safety.3': "Consigo pedir ajuda quando uma coisa é pesada demais.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.emergency.1': "Consigo perguntar onde está o extintor.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.emergency.2': "Consigo comunicar um acidente.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.apply.1': "Consigo dizer que experiência tenho.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.apply.2': "Consigo falar de mim numa entrevista de emprego.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.1': "Consigo perguntar quantas horas trabalho por semana.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.2': "Consigo perguntar se o meu contrato é a termo ou sem termo.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.contract.3': "Consigo dizer quando posso e quando não posso trabalhar.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.grow.1': "Consigo dizer que diplomas e certificados tenho.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.grow.2': "Consigo dizer o que faço bem.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.lost.1': "Consigo dizer que o meu contrato vai acabar.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.lost.2': "Consigo perguntar se me pagam o subsídio de férias.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.stage.1': "Consigo perguntar quem é o meu orientador na empresa.", // nieuw, nalezen // nagelezen AI 31 okt
    'kjn.u.stage.2': "Consigo pedir feedback e um exemplo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.time.1': "Consigo dizer a que horas começa o meu turno.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.time.2': "Consigo dizer que estou doente.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.pay.1': "Consigo dizer que o meu recibo de vencimento não está certo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.pay.2': "Consigo ler palavras como bruto e netto.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.leave.1': "Consigo pedir uma licença ou férias.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.leave.2': "Consigo dizer que o meu filho está doente.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.1': "Consigo telefonar e dizer quem sou.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.2': "Consigo pedir a alguém que me ligue de volta.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.3': "Consigo escrever uma mensagem curta para o trabalho.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.1': "Consigo ler regras como «Roken verboden».", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.2': "Consigo perguntar onde posso fumar.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.3': "Consigo dizer que uma coisa não é permitida.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.1': "Consigo perceber horas como «kwart over vier».", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.2': "Consigo dizer quanto custa ou pesa uma coisa.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.3': "Consigo distinguir números como 13 e 30.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shop.1': "Consigo perguntar a um cliente se quer pagar com cartão.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shop.2': "Consigo indicar o caminho na loja a um cliente.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ai.1': "Consigo perguntar se uma resposta está certa.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ai.2': "Consigo dizer que quero falar com uma pessoa.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.finish.1': "Consigo perguntar o que significa uma palavra na ordem de trabalho.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.finish.2': "Consigo dizer o que está pronto e o que não está.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.online.1': "Consigo dizer que a minha palavra-passe não funciona.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.online.2': "Consigo reconhecer um e-mail suspeito.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.1': "Consigo dizer que há uma coisa que me incomoda.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.2': "Consigo dizer que não a trabalho extra, com calma.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.3': "Consigo perguntar o que tenho de fazer primeiro.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.1': 'Consigo explicar o que está mal.', // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.2': 'Consigo dizer o que ouvi.', // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.3': 'Consigo pedir uma conversa a tempo.', // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.1': 'Consigo pedir um exemplo quando recebo feedback.', // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.2': 'Consigo dizer com simpatia o que pode ser melhor.', // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.3': 'Consigo fazer uma pergunta numa reunião de equipa.', // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.1': "Consigo conversar um pouco na pausa.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.2': "Consigo dizer que cometi um erro.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.3': "Consigo dizer que uma coisa passa o meu limite.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sayings.1': "Consigo perceber algumas expressões comuns.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sayings.2': "Consigo dizer que uma coisa é muito fácil (een eitje).", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.rights.1': "Consigo dizer que tenho direito a uma pausa.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.rights.2': "Consigo dizer que quero apresentar uma queixa.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.exploit.1': "Consigo dizer que o meu passaporte fica comigo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.exploit.2': "Consigo perguntar se posso comunicar uma coisa sem dar o meu nome.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.papers.1': "Consigo dizer que a minha morada mudou.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.papers.2': "Consigo perguntar quanto é a renda.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.1': "Consigo dizer onde me dói.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.2': "Consigo pedir uma consulta com o médico de família.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.1': "Consigo dizer que não percebo uma carta.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.2': "Consigo dizer que não a um burlão ao telefone.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.travel.1': "Consigo dizer como vou para o trabalho.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.travel.2': "Consigo perguntar onde é a paragem do autocarro.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.society.1': "Consigo perguntar se posso votar.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.society.2': "Consigo dizer que quero fazer uma reclamação.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.1': "Consigo perceber instruções curtas no armazém.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.2': "Consigo dizer onde está uma coisa: à esquerda ou à direita.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.build.1': "Consigo perceber um aviso na obra.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.build.2': "Consigo pedir ferramentas.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.1': "Consigo dizer que há uma avaria.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.2': "Consigo dizer o que está mal num produto.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.care.1': "Consigo perguntar a um cliente se posso ajudar.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.care.2': "Consigo passar uma informação à enfermeira.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.horeca.1': "Consigo perguntar aos clientes o que desejam beber.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.horeca.2': "Consigo dizer que vou perguntar ao chefe.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.clean.1': "Consigo perguntar onde estão as coisas de limpeza.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.clean.2': "Consigo avisar alguém de que o chão está escorregadio.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kas.1': "Consigo perguntar em que fila começo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kas.2': "Consigo perguntar se uma estufa foi pulverizada.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tech.1': "Consigo perguntar se ainda há corrente.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tech.2': "Consigo dizer que um cabo está avariado.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.garage.1': "Consigo dizer que um pneu está furado.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.garage.2': "Consigo dizer que primeiro o cliente tem de concordar.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.1': "Consigo comunicar uma baixa por doença e o meu regresso.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.2': "Consigo dizer o que ainda não consigo fazer.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.3': "Consigo dizer que no início trabalho meios dias.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.3': "Consigo dizer que o trabalho está a ser demais para mim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.3': "Consigo avisar que tenho um pequeno corte.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.1': "Consigo dizer que o cliente não está em casa.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.2': "Consigo pedir aos vizinhos que fiquem com uma encomenda.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.3': "Consigo perguntar quem decide a minha rota e os meus horários.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.1': "Consigo pedir a talocha dentada ou a colher de pedreiro.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.2': "Consigo perguntar por onde começo com os azulejos.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.3': "Consigo dizer que a parede ainda não está seca.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Metselen, hout en vastmaken" and "Machines en gereedschap" (20-21 November 2026).
    'kjn.u.ruwbouw.1': "Consigo pedir o serrote ou o berbequim sem fio.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ruwbouw.2': "Consigo perguntar como fixo uma prateleira.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.machines.1': "Consigo dizer que a proteção da máquina está partida.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.machines.2': "Consigo perguntar de quanto em quanto tempo tiro uma amostra.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Elektra, leidingen en metaal" (21 November 2026).
    'kjn.u.install.1': "Consigo perguntar se posso abrir o quadro elétrico.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.install.2': "Consigo dizer que uma união está a pingar.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Assemblage en montage" (21 November 2026).
    'kjn.u.montage.1': "Consigo dizer que a caixa de peças está quase vazia.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.montage.2': "Consigo perguntar quão apertado tem de ficar um parafuso.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Kweken, sorteren en de kas" and "Banden, olie en remmen" (22 November 2026).
    'kjn.u.kweek.1': "Consigo dizer que há bolor numa planta.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kweek.2': "Consigo perguntar se um tomate está maduro que chegue.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carservice.1': "Consigo dizer que a luz de aviso está acesa.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carservice.2': "Consigo perguntar quanto óleo tem de levar.", // nieuw, nalezen // nagelezen AI 28 nov
    // The new sectors (23 November 2026).
    'kjn.u.mowing.1': "Consigo dizer que a relva está molhada demais.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.mowing.2': "Consigo perguntar que ramos têm de sair.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.planting.1': "Consigo dizer que há vidros partidos.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.planting.2': "Consigo perguntar se posso atravessar a estrada.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.frontdesk.1': "Consigo cumprimentar e ajudar um visitante.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.frontdesk.2': "Consigo perguntar para quem é uma encomenda.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.maintenance.1': "Consigo comunicar uma avaria.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.maintenance.2': "Consigo perguntar para onde tem de ir uma secretária.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.guarding.1': "Consigo pedir para ver a identificação de alguém.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.guarding.2': "Consigo dizer pelo rádio o que vejo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.incidents.1': "Consigo ligar para o 112 e dizer o que se passa.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.incidents.2': "Consigo falar com calma com um cliente zangado.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodhygiene.1': "Consigo dizer que a câmara frigorífica está quente demais.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodhygiene.2': "Consigo perguntar se isto tem frutos secos.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodline.1': "Consigo dizer que a etiqueta não está certa.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodline.2': "Consigo perguntar quanto tem de ir numa caixinha.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.collection.1': "Consigo ajudar o motorista a fazer marcha-atrás.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.collection.2': "Consigo dizer que um contentor de lixo está pesado demais.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.recycling.1': "Consigo dizer a um visitante para onde vai o lixo dele.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.recycling.2': "Consigo dizer que a prensa está encravada.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.toddlers.1': "Consigo dizer que vou mudar a fralda a uma criança.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.toddlers.2': "Consigo perguntar se uma criança já está a dormir.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.daycare.1': "Consigo contar a um pai ou a uma mãe como correu o dia.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.daycare.2': "Consigo perguntar quem vem buscar uma criança.", // nieuw, nalezen // nagelezen AI 28 nov
    // Five new units (23 November 2026).
    'kjn.u.uitzend.1': "Consigo perguntar em que fase estou.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.uitzend.2': "Consigo perguntar para que é um desconto no meu salário.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.housekeeping.1': "Consigo dizer que uma sanita está entupida.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.housekeeping.2': "Consigo perguntar quanto produto vai no balde.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.cooking.1': "Consigo perguntar ao chefe como cortar uma coisa.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.cooking.2': "Consigo perguntar a um cliente se quer pagar em separado.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carework.1': "Consigo perguntar a um cliente o que quer vestir.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carework.2': "Consigo contar à enfermeira o que vi.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shopfloor.1': "Consigo pedir o talão a um cliente.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shopfloor.2': "Consigo dizer que a loja vai fechar daqui a pouco.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" and the VOG (23 November 2026).
    'kjn.u.safework.1': "Consigo reconhecer algumas palavras sobre sinais de segurança e fogo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safework.2': "Consigo perguntar se um produto é tóxico.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" at five lessons (5 December 2026): l.height.
    'kjn.u.safework.3': "Consigo pedir a um colega que segure a escada.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Operator in de procesindustrie" (23 November 2026).
    'kjn.u.process.1': "Consigo dizer que a pressão está alta demais.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.process.2': "Consigo contar na passagem de turno o que aconteceu.", // nieuw, nalezen // nagelezen AI 28 nov
    // eight new lessons (26 November 2026).
    'kjn.u.rights.3': "Consigo dizer que me tratam de forma diferente.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.3': "Consigo pedir um plano de pagamentos.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.3': "Consigo dizer que não conduzo um empilhador retrátil sem formação.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.process.3': "Consigo perguntar quanto é preciso pôr de uma matéria-prima.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Wat is er gebeurd?" (u.past, 4 December 2026).
    'kjn.u.past.1': "Consigo dizer o que fiz.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.past.2': "Consigo contar o que aconteceu.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Waarom? Een reden geven" (u.reason, 4 December 2026).
    'kjn.u.reason.1': { m: "Consigo dizer porque é que estou atrasado.", f: "Consigo dizer porque é que estou atrasada.", x: "Consigo dizer porque é que chego tarde." }, // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.reason.2': "Consigo perguntar porque é que uma coisa tem de ser feita.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Klanten helpen" (u.customers, 4 December 2026).
    'kjn.u.customers.1': "Consigo indicar o caminho a um visitante.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.customers.2': "Consigo reagir com calma quando um cliente se queixa.", // nieuw, nalezen // nagelezen AI 15 dec
    // Dieren: "Werken met vee" (u.livestock) and "Dierverzorging" (u.animalcare), 4 December 2026.
    'kjn.u.livestock.1': "Consigo dizer que um bebedouro está estragado.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.livestock.2': "Consigo perguntar que vaca está a tomar medicamentos.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.animalcare.1': "Consigo dizer o que vejo num animal doente.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.animalcare.2': "Consigo contar a um dono como correu.", // nieuw, nalezen // nagelezen AI 15 dec
    // Hotel en recreatie: "Werken in een hotel" (u.hotel) and "Recreatie en evenementen" (u.recreation), 4 December 2026.
    'kjn.u.hotel.1': "Consigo perguntar a um hóspede quando posso fazer o quarto.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.hotel.2': "Consigo dizer onde encontrei uma coisa.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.recreation.1': "Consigo explicar com simpatia a um visitante que uma coisa não é permitida.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.recreation.2': "Consigo dizer o que uma criança tem vestido.", // nieuw, nalezen // nagelezen AI 15 dec
    // Bouw en techniek: "Bij de klant: verwarming en zonnepanelen" (u.homeinstall) and "Elektrisch, APK en de fiets" (u.evbike), 6 December 2026.
    'kjn.u.homeinstall.1': "Consigo explicar a um cliente o que vou fazer.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'kjn.u.homeinstall.2': "Consigo dizer que a pressão da água está baixa demais.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'kjn.u.evbike.1': { m: "Consigo dizer que não estou habilitado.", f: "Consigo dizer que não estou habilitada.", x: "Consigo dizer que não tenho habilitação." }, // nieuw, nalezen (AI-correctie 15 dec 2026)
    'kjn.u.evbike.2': "Consigo perguntar se um carro passou na inspeção técnica.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    // Voedingsindustrie and Logistiek: "Ontvangst, bakken en vlees" (u.foodintake) and "Voorraad, retouren en de koelcel" (u.stock), 6 December 2026.
    'kjn.u.foodintake.1': "Consigo perguntar se uma entrega está de acordo com a guia de remessa.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.foodintake.2': "Consigo dizer que uma máquina tem de ser desligada primeiro.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.stock.1': "Consigo dizer que o stock não está certo.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.stock.2': "Consigo perguntar o que quer dizer uma mensagem de erro.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Weer en werk" (u.weather, 19 December 2026).
    'kjn.u.weather.1': "Consigo dizer que o calor me está a incomodar.", // nieuw, nalezen
    'kjn.u.weather.2': "Consigo perguntar se o trabalho se mantém com mau tempo.", // nieuw, nalezen
    // "Straks en morgen" (u.future, 19 December 2026).
    'kjn.u.future.1': "Consigo dizer o que vou fazer daqui a pouco.", // nieuw, nalezen
    'kjn.u.future.2': "Consigo dizer o que prefiro fazer.", // nieuw, nalezen
    // "Op het land" (u.field, 19 December 2026).
    'kjn.u.field.1': "Consigo perguntar como tenho de apanhar a fruta.", // nieuw, nalezen
    'kjn.u.field.2': "Consigo perguntar se recebo à peça ou à hora.", // nieuw, nalezen
    // "Op de vrachtwagen" (u.truck, 19 December 2026).
    'kjn.u.truck.1': "Consigo dizer que o meu tempo de condução acabou.", // nieuw, nalezen
    'kjn.u.truck.2': "Consigo dizer onde tive uma avaria.", // nieuw, nalezen
    // "Ouder en werk" (u.parent, 21 December 2026).
    'kjn.u.parent.1': "Consigo avisar a escola de que o meu filho está doente.", // nieuw, nalezen
    'kjn.u.parent.2': "Consigo perguntar à professora como está o meu filho.", // nieuw, nalezen
    // "Feestdagen en geloof" (u.feast, 21 December 2026).
    'kjn.u.feast.1': "Consigo pedir um dia de folga para a minha festa.", // nieuw, nalezen
    'kjn.u.feast.2': "Consigo dizer que não ao álcool de forma simpática.", // nieuw, nalezen
    // "De klantmanager" (u.caseworker, 21 December 2026).
    'kjn.u.caseworker.1': "Consigo mudar uma marcação na câmara municipal.", // nieuw, nalezen
    'kjn.u.caseworker.2': "Consigo dizer em que setor procuro trabalho.", // nieuw, nalezen
    // "Jezelf en je familie" (u.family, 23 December 2026).
    'kjn.u.family.1': "Consigo dizer de onde venho e onde moro.", // nieuw, nalezen
    'kjn.u.family.2': "Consigo contar alguma coisa sobre a minha família.", // nieuw, nalezen
    // "Boodschappen en kleren" (u.groceries, 23 December 2026).
    'kjn.u.groceries.1': "Consigo perguntar numa loja onde está alguma coisa.", // nieuw, nalezen
    'kjn.u.groceries.2': "Consigo pedir outro tamanho.", // nieuw, nalezen
    // "Tijd, maanden en getallen" (u.clock, 23 December 2026).
    'kjn.u.clock.1': "Consigo dizer que horas são.", // nieuw, nalezen
    'kjn.u.clock.2': "Consigo perceber uma data com o dia e o mês.", // nieuw, nalezen
    'kjn.u.clock.3': "Consigo perceber números até mil.", // nieuw, nalezen
    // "Gewone woorden" (u.peoplebody and u.dayandtown, 24 December 2026).
    'kjn.u.peoplebody.1': "Sei dizer quem é alguém.", // nieuw, nalezen
    'kjn.u.peoplebody.2': "Sei dizer onde me dói.", // nieuw, nalezen
    'kjn.u.dayandtown.1': "Sei dizer quando trabalho: de dia, à tarde ou à noite.", // nieuw, nalezen
    'kjn.u.dayandtown.2': "Sei contar o que gosto de fazer nos tempos livres.", // nieuw, nalezen
    // "Bij de dokter" (u.doctor, 23 December 2026).
    'kjn.u.doctor.1': "Consigo dizer ao médico o que tenho.", // nieuw, nalezen
    'kjn.u.doctor.2': "Consigo marcar uma consulta com o médico.", // nieuw, nalezen
    // "Een huis zoeken en houden" (u.findhome, 23 December 2026).
    'kjn.u.findhome.1': "Consigo dizer o que está avariado na minha casa.", // nieuw, nalezen
    'kjn.u.findhome.2': "Consigo perguntar se posso pagar em prestações.", // nieuw, nalezen
    // "DigiD en toeslagen" (u.digid, 23 December 2026).
    'kjn.u.digid.1': "Consigo dizer que o meu rendimento mudou.", // nieuw, nalezen
    'kjn.u.digid.2': "Consigo dizer que não partilho o meu código.", // nieuw, nalezen
    // "Veilig thuis" (u.safehome, 23 December 2026).
    'kjn.u.safehome.1': "Consigo dizer que preciso de ajuda.", // nieuw, nalezen
    'kjn.u.safehome.2': "Consigo perguntar se uma conversa é secreta.", // nieuw, nalezen
    // "Noodsituaties" (u.alert, 23 December 2026).
    'kjn.u.alert.1': "Consigo perguntar o que diz um aviso.", // nieuw, nalezen
    'kjn.u.alert.2': "Consigo dizer o que há num kit de emergência.", // nieuw, nalezen
  },
};

export default t;
