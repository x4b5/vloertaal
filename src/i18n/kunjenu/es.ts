import type { CultureTranslation } from '../culture/types';

/** "Wat kun je nu?" in Spanish (src/content/kunJeNu.ts): the heading, the note, the coach card's line and
 *  the can-do sentences of all eight themes. */
const t: CultureTranslation = {
  ui: {
    kunJeNu: "¿Qué puedes hacer ahora?", // nieuw, nalezen // nagelezen AI 28 nov
    kunNote: "El nivel junto a cada frase es una orientación, no un nivel oficial.", // nieuw, nalezen // nagelezen AI 28 nov
    coachCanDo: "Cuántas frases «Puedo…» tienes de los temas terminados", // nieuw, nalezen // nagelezen AI 28 nov
    kunLuisteren: "escuchar", // nieuw, nalezen // nagelezen AI 28 nov
    kunSpreken: "hablar", // nieuw, nalezen // nagelezen AI 28 nov
    kunLezen: "leer", // nieuw, nalezen // nagelezen AI 28 nov
    kunSchrijven: "escribir", // nieuw, nalezen // nagelezen AI 28 nov
    kunGesprekken: "conversar", // nieuw, nalezen // nagelezen AI 28 nov
  },
  gloss: {
    'kjn.u.firstday.1': "Puedo presentarme a un compañero de trabajo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.firstday.2': "Puedo preguntar a quién me tengo que presentar.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.help.1': "Puedo decir que no entiendo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.help.2': "Puedo pedir que alguien hable más despacio.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.basis.1': "Puedo entender y decir los números hasta el veinte.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.basis.2': "Puedo decir quién soy y qué tengo.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.basis.3': "Puedo decir qué tengo que hacer, qué puedo hacer y qué quiero.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.do.1': "Puedo entender una instrucción corta, como «Zet het neer».", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.do.2': "Puedo decir que he terminado una tarea.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tools.1': "Puedo pedir que alguien lo escriba o me lo enseñe.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tools.2': "Puedo repetir una instrucción para comprobar que la he entendido.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'kjn.u.tools.3': "Puedo decir que quiero practicar neerlandés.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.1': "Puedo deletrear mi nombre.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.2': "Puedo decir qué días puedo trabajar.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.3': "Puedo entender una fecha cuando la oigo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sounds.1': "Puedo distinguir palabras como man y maan.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sounds.2': "Puedo repetir frases cortas con sonidos difíciles.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safety.1': "Puedo entender un aviso como «Pas op!».", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safety.2': "Puedo decir que todavía no he aprendido algo.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid" at five lessons (5 December 2026): l.lift and l.nearmiss.
    'kjn.u.safety.3': "Puedo pedir ayuda cuando algo pesa demasiado.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.emergency.1': "Puedo preguntar dónde está el extintor.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.emergency.2': "Puedo avisar de un accidente.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.apply.1': "Puedo contar qué experiencia tengo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.apply.2': "Puedo hablar de mí en una entrevista de trabajo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.1': "Puedo preguntar cuántas horas trabajo a la semana.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.2': "Puedo preguntar si mi contrato es temporal o fijo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.3': "Puedo decir cuándo puedo y cuándo no puedo trabajar.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.grow.1': "Puedo decir qué diplomas y certificados tengo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.grow.2': "Puedo decir qué se me da bien.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.lost.1': "Puedo decir que mi contrato termina.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.lost.2': "Puedo preguntar si voy a recibir mi paga de vacaciones.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'kjn.u.stage.1': "Puedo preguntar quién es mi tutor de empresa.", // nieuw, nalezen // nagelezen AI 31 okt
    'kjn.u.stage.2': "Puedo pedir comentarios y un ejemplo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.time.1': "Puedo decir a qué hora empieza mi turno.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.time.2': { m: "Puedo decir que estoy enfermo.", f: "Puedo decir que estoy enferma.", x: "Puedo decir que me encuentro mal." }, // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.pay.1': "Puedo decir que mi nómina no está bien.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.pay.2': "Puedo leer palabras como bruto y netto.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.leave.1': "Puedo pedir días de permiso.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.leave.2': "Puedo decir que mi hijo está enfermo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.1': "Puedo llamar y decir quién soy.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.2': "Puedo pedir que alguien me devuelva la llamada.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.3': "Puedo escribir un mensaje corto al trabajo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.1': "Puedo leer normas como «Roken verboden».", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.2': "Puedo preguntar dónde se puede fumar.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.3': "Puedo decir que algo no está permitido.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.1': "Puedo entender horas como «kwart over vier».", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.2': "Puedo decir cuánto cuesta o pesa algo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.3': "Puedo distinguir números como 13 y 30.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.shop.1': "Puedo preguntar a un cliente si quiere pagar con tarjeta.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shop.2': "Puedo indicar a un cliente el camino en la tienda.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ai.1': "Puedo preguntar si una respuesta es correcta.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ai.2': "Puedo decir que quiero hablar con una persona.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.finish.1': "Puedo preguntar qué significa una palabra de la orden de trabajo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.finish.2': "Puedo decir qué está terminado y qué no.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.online.1': "Puedo decir que mi contraseña no funciona.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.online.2': "Puedo reconocer un correo sospechoso.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.1': "Puedo decir que hay algo que me molesta.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.2': "Puedo decir que no con calma al trabajo extra.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.3': "Puedo preguntar qué tengo que hacer primero.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.1': 'Puedo explicar qué va mal.', // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.2': 'Puedo decir lo que he oído.', // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.3': 'Puedo pedir a tiempo una conversación.', // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.1': 'Puedo pedir un ejemplo cuando recibo feedback.', // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.2': 'Puedo decir con amabilidad lo que puede mejorar.', // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.3': 'Puedo hacer una pregunta en una reunión de equipo.', // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.1': "Puedo charlar un poco en la pausa.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.2': "Puedo decir que he cometido un error.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.3': "Puedo decir que algo sobrepasa mis límites.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'kjn.u.sayings.1': "Puedo entender algunas expresiones comunes.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sayings.2': "Puedo decir que algo es muy fácil (een eitje).", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.rights.1': "Puedo decir que tengo derecho a una pausa.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.rights.2': "Puedo decir que quiero presentar una queja.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.exploit.1': "Puedo decir que mi pasaporte se queda conmigo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.exploit.2': "Puedo preguntar si puedo avisar de algo sin dar mi nombre.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.papers.1': "Puedo decir que mi dirección ha cambiado.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.papers.2': "Puedo preguntar cuánto es el alquiler.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.1': "Puedo decir dónde me duele.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.2': "Puedo pedir una cita con el médico de cabecera.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.1': "Puedo decir que no entiendo una carta.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.2': "Puedo decir que no a un estafador por teléfono.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.travel.1': "Puedo contar cómo voy al trabajo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.travel.2': "Puedo preguntar dónde está la parada de autobús.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.society.1': "Puedo preguntar si puedo votar.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.society.2': "Puedo decir que quiero presentar un recurso.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.warehouse.1': "Puedo entender instrucciones cortas en el almacén.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.2': "Puedo decir dónde está algo: a la izquierda o a la derecha.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.build.1': "Puedo entender un aviso en la obra.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.build.2': "Puedo pedir herramientas.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.1': "Puedo decir que hay una avería.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.2': "Puedo decir qué le pasa a un producto.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.care.1': "Puedo preguntar a la persona que cuido si puedo ayudarle.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'kjn.u.care.2': "Puedo comunicar algo a la enfermera.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.horeca.1': "Puedo preguntar a los clientes qué desean tomar.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.horeca.2': "Puedo decir que se lo pregunto al jefe de cocina.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.clean.1': "Puedo preguntar dónde están las cosas de limpieza.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.clean.2': "Puedo avisar a alguien de que el suelo resbala.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kas.1': "Puedo preguntar en qué fila empiezo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kas.2': "Puedo preguntar si han fumigado un invernadero.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tech.1': "Puedo preguntar si todavía hay corriente.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tech.2': "Puedo decir que un cable está roto.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.garage.1': "Puedo decir que un neumático está pinchado.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.garage.2': "Puedo decir que primero el cliente tiene que estar de acuerdo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.1': "Puedo avisar de que estoy de baja y de que vuelvo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.2': "Puedo decir lo que todavía no puedo hacer.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.3': "Puedo decir que al principio trabajo medias jornadas.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.3': "Puedo decir que el trabajo se me hace demasiado.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.3': "Puedo avisar de que tengo un pequeño corte.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.1': "Puedo decir que el cliente no está en casa.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.2': "Puedo pedir a los vecinos que se queden con un paquete.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.3': "Puedo preguntar quién decide mi ruta y mis horarios.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.1': "Puedo pedir la llana dentada o la paleta.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.2': "Puedo preguntar por dónde empiezo con los azulejos.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.3': "Puedo decir que la pared todavía no está seca.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Metselen, hout en vastmaken" and "Machines en gereedschap" (20-21 November 2026).
    'kjn.u.ruwbouw.1': "Puedo pedir el serrucho o el taladro de batería.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ruwbouw.2': "Puedo preguntar cómo fijo una tabla.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.machines.1': "Puedo decir que la protección de la máquina está rota.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.machines.2': "Puedo preguntar cada cuánto tomo una muestra.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Elektra, leidingen en metaal" (21 November 2026).
    'kjn.u.install.1': "Puedo preguntar si puedo abrir el cuadro eléctrico.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.install.2': "Puedo decir que un racor pierde agua.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Assemblage en montage" (21 November 2026).
    'kjn.u.montage.1': "Puedo decir que la caja de piezas está casi vacía.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.montage.2': "Puedo preguntar cuánto hay que apretar un perno.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Kweken, sorteren en de kas" and "Banden, olie en remmen" (22 November 2026).
    'kjn.u.kweek.1': "Puedo decir que hay moho en una planta.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kweek.2': "Puedo preguntar si un tomate está bastante maduro.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carservice.1': "Puedo decir que el testigo está encendido.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carservice.2': "Puedo preguntar cuánto aceite hay que echar.", // nieuw, nalezen // nagelezen AI 28 nov
    // The new sectors (23 November 2026).
    'kjn.u.mowing.1': "Puedo decir que la hierba está demasiado mojada.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.mowing.2': "Puedo preguntar qué ramas hay que quitar.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.planting.1': "Puedo decir que hay cristales rotos.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.planting.2': "Puedo preguntar si puedo cruzar.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.frontdesk.1': "Puedo saludar y ayudar a un visitante.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.frontdesk.2': "Puedo preguntar para quién es un paquete.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.maintenance.1': "Puedo avisar de una avería.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.maintenance.2': "Puedo preguntar adónde tiene que ir un escritorio.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.guarding.1': "Puedo pedir a alguien que me enseñe su identificación.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.guarding.2': "Puedo decir por la radio lo que veo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.incidents.1': "Puedo llamar al 112 y decir qué pasa.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.incidents.2': "Puedo hablar con calma a un cliente enfadado.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodhygiene.1': "Puedo decir que en la cámara frigorífica hace demasiado calor.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodhygiene.2': "Puedo preguntar si lleva frutos secos.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodline.1': "Puedo decir que la etiqueta no está bien.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodline.2': "Puedo preguntar cuánto tiene que ir en una tarrina.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.collection.1': "Puedo ayudar al conductor a dar marcha atrás.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.collection.2': "Puedo decir que un contenedor con ruedas pesa demasiado.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.recycling.1': "Puedo decirle a un visitante dónde va su basura.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.recycling.2': "Puedo decir que la prensa está atascada.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.toddlers.1': "Puedo decir que voy a cambiar a un niño.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.toddlers.2': "Puedo preguntar si un niño ya está dormido.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.daycare.1': "Puedo contarle a un padre o una madre cómo ha ido el día.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.daycare.2': "Puedo preguntar quién viene a recoger a un niño.", // nieuw, nalezen // nagelezen AI 28 nov
    // Five new units (23 November 2026).
    'kjn.u.uitzend.1': "Puedo preguntar en qué fase estoy.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.uitzend.2': "Puedo preguntar para qué es un descuento en mi sueldo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.housekeeping.1': "Puedo decir que un inodoro está atascado.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.housekeeping.2': "Puedo preguntar cuánto producto va en el cubo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.cooking.1': "Puedo preguntar al jefe de cocina cómo cortar algo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.cooking.2': "Puedo preguntar a un cliente si quiere pagar por separado.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carework.1': "Puedo preguntar a un cliente qué quiere ponerse.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carework.2': "Puedo contarle a la enfermera lo que he visto.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shopfloor.1': "Puedo pedirle el tique a un cliente.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shopfloor.2': "Puedo decir que la tienda cierra pronto.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" and the VOG (23 November 2026).
    'kjn.u.safework.1': "Puedo reconocer algunas palabras sobre las señales de seguridad y el fuego.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safework.2': "Puedo preguntar si un producto es tóxico.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" at five lessons (5 December 2026): l.height.
    'kjn.u.safework.3': "Puedo pedir a un compañero que sujete la escalera.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Operator in de procesindustrie" (23 November 2026).
    'kjn.u.process.1': "Puedo decir que la presión está demasiado alta.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.process.2': "Puedo contar en el relevo lo que ha pasado.", // nieuw, nalezen // nagelezen AI 28 nov
    // eight new lessons (26 November 2026).
    'kjn.u.rights.3': "Puedo decir que me tratan de forma diferente.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.3': "Puedo pedir un plan de pagos.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.3': "Puedo decir que no conduzco una carretilla retráctil sin formación.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.process.3': "Puedo preguntar cuánto hay que echar de una materia prima.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Wat is er gebeurd?" (u.past, 4 December 2026).
    'kjn.u.past.1': "Puedo decir lo que he hecho.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.past.2': "Puedo contar lo que ha pasado.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Waarom? Een reden geven" (u.reason, 4 December 2026).
    'kjn.u.reason.1': "Puedo decir por qué llego tarde.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.reason.2': "Puedo preguntar por qué hay que hacer algo.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Klanten helpen" (u.customers, 4 December 2026).
    'kjn.u.customers.1': "Puedo indicarle el camino a un visitante.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.customers.2': "Puedo reaccionar con calma cuando un cliente se queja.", // nieuw, nalezen // nagelezen AI 15 dec
    // Dieren: "Werken met vee" (u.livestock) and "Dierverzorging" (u.animalcare), 4 December 2026.
    'kjn.u.livestock.1': "Puedo decir que un bebedero está roto.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.livestock.2': "Puedo preguntar qué vaca recibe medicamentos.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.animalcare.1': "Puedo decir lo que veo en un animal enfermo.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.animalcare.2': "Puedo contarle a un dueño cómo ha ido.", // nieuw, nalezen // nagelezen AI 15 dec
    // Hotel en recreatie: "Werken in een hotel" (u.hotel) and "Recreatie en evenementen" (u.recreation), 4 December 2026.
    'kjn.u.hotel.1': "Puedo preguntar a un huésped cuándo le limpio la habitación.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.hotel.2': "Puedo decir dónde he encontrado algo.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.recreation.1': "Puedo explicar con amabilidad a un visitante que algo no está permitido.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.recreation.2': "Puedo decir qué ropa lleva un niño.", // nieuw, nalezen // nagelezen AI 15 dec
    // Bouw en techniek: "Bij de klant: verwarming en zonnepanelen" (u.homeinstall) and "Elektrisch, APK en de fiets" (u.evbike), 6 December 2026.
    'kjn.u.homeinstall.1': "Puedo explicar a un cliente lo que voy a hacer.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.homeinstall.2': "Puedo decir que la presión del agua está demasiado baja.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.evbike.1': { m: "Puedo decir que no estoy habilitado.", f: "Puedo decir que no estoy habilitada.", x: "Puedo decir que no tengo la habilitación." }, // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.evbike.2': "Puedo preguntar si un coche ha pasado la inspección técnica.", // nieuw, nalezen // nagelezen AI 15 dec
    // Voedingsindustrie and Logistiek: "Ontvangst, bakken en vlees" (u.foodintake) and "Voorraad, retouren en de koelcel" (u.stock), 6 December 2026.
    'kjn.u.foodintake.1': "Puedo preguntar si una entrega coincide con el albarán.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.foodintake.2': "Puedo decir que primero hay que apagar una máquina.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.stock.1': "Puedo decir que las existencias no cuadran.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.stock.2': "Puedo preguntar qué significa un mensaje de error.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Weer en werk" (u.weather, 19 December 2026).
    'kjn.u.weather.1': "Puedo decir que me molesta el calor.", // nieuw, nalezen
    'kjn.u.weather.2': "Puedo preguntar si el trabajo sigue adelante con mal tiempo.", // nieuw, nalezen
    // "Straks en morgen" (u.future, 19 December 2026).
    'kjn.u.future.1': "Puedo decir lo que voy a hacer más tarde.", // nieuw, nalezen
    'kjn.u.future.2': "Puedo decir lo que prefiero hacer.", // nieuw, nalezen
    // "Op het land" (u.field, 19 December 2026).
    'kjn.u.field.1': "Puedo preguntar cómo tengo que recoger la fruta.", // nieuw, nalezen
    'kjn.u.field.2': "Puedo preguntar si me pagan por pieza o por hora.", // nieuw, nalezen
    // "Op de vrachtwagen" (u.truck, 19 December 2026).
    'kjn.u.truck.1': "Puedo decir que se me ha acabado el tiempo de conducción.", // nieuw, nalezen
    'kjn.u.truck.2': "Puedo decir dónde he tenido una avería.", // nieuw, nalezen
    // "Ouder en werk" (u.parent, 21 December 2026).
    'kjn.u.parent.1': "Puedo avisar a la escuela de que mi hijo está enfermo.", // nieuw, nalezen
    'kjn.u.parent.2': "Puedo preguntar a la maestra qué tal va mi hijo.", // nieuw, nalezen
    // "Feestdagen en geloof" (u.feast, 21 December 2026).
    'kjn.u.feast.1': "Puedo pedir un día libre para mi fiesta.", // nieuw, nalezen
    'kjn.u.feast.2': "Puedo decir que no al alcohol de forma amable.", // nieuw, nalezen
    // "De klantmanager" (u.caseworker, 21 December 2026).
    'kjn.u.caseworker.1': "Puedo cambiar una cita en el ayuntamiento.", // nieuw, nalezen
    'kjn.u.caseworker.2': "Puedo decir en qué sector busco trabajo.", // nieuw, nalezen
    // "Jezelf en je familie" (u.family, 23 December 2026).
    'kjn.u.family.1': "Puedo decir de dónde vengo y dónde vivo.", // nieuw, nalezen
    'kjn.u.family.2': "Puedo contar algo sobre mi familia.", // nieuw, nalezen
    // "Boodschappen en kleren" (u.groceries, 23 December 2026).
    'kjn.u.groceries.1': "Puedo preguntar en una tienda dónde está algo.", // nieuw, nalezen
    'kjn.u.groceries.2': "Puedo pedir otra talla.", // nieuw, nalezen
    // "Tijd, maanden en getallen" (u.clock, 23 December 2026).
    'kjn.u.clock.1': "Puedo decir qué hora es.", // nieuw, nalezen
    'kjn.u.clock.2': "Puedo entender una fecha con el día y el mes.", // nieuw, nalezen
    'kjn.u.clock.3': "Puedo entender números hasta mil.", // nieuw, nalezen
    // "Gewone woorden" (u.peoplebody and u.dayandtown, 24 December 2026).
    'kjn.u.peoplebody.1': "Sé decir quién es alguien.", // nieuw, nalezen
    'kjn.u.peoplebody.2': "Sé decir dónde me duele.", // nieuw, nalezen
    'kjn.u.dayandtown.1': "Sé decir cuándo trabajo: de día, por la tarde o de noche.", // nieuw, nalezen
    'kjn.u.dayandtown.2': "Sé contar qué me gusta hacer en mi tiempo libre.", // nieuw, nalezen
    // "Bij de dokter" (u.doctor, 23 December 2026).
    'kjn.u.doctor.1': "Puedo decirle al médico qué me pasa.", // nieuw, nalezen
    'kjn.u.doctor.2': "Puedo pedir una cita con el médico.", // nieuw, nalezen
    // "Een huis zoeken en houden" (u.findhome, 23 December 2026).
    'kjn.u.findhome.1': "Puedo decir qué está roto en mi casa.", // nieuw, nalezen
    'kjn.u.findhome.2': "Puedo preguntar si puedo pagar a plazos.", // nieuw, nalezen
    // "DigiD en toeslagen" (u.digid, 23 December 2026).
    'kjn.u.digid.1': "Puedo decir que mis ingresos han cambiado.", // nieuw, nalezen
    'kjn.u.digid.2': "Puedo decir que no comparto mi código.", // nieuw, nalezen
    // "Veilig thuis" (u.safehome, 23 December 2026).
    'kjn.u.safehome.1': "Puedo decir que necesito ayuda.", // nieuw, nalezen
    'kjn.u.safehome.2': "Puedo preguntar si una conversación es secreta.", // nieuw, nalezen
    // "Noodsituaties" (u.alert, 23 December 2026).
    'kjn.u.alert.1': "Puedo preguntar qué dice un aviso.", // nieuw, nalezen
    'kjn.u.alert.2': "Puedo decir qué hay en un kit de emergencia.", // nieuw, nalezen
  },
};

export default t;
