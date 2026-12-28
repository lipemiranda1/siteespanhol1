/* =====================================================================
   CONTEÚDO DO APP (textos em espanhol). Mude textos SÓ aqui.
   Versículos: Reina-Valera 1909 (domínio público), com a acentuação atual.
   ===================================================================== */
window.CONTENIDO = {

  PAISES: {
    MX:['México','MXN'], CO:['Colombia','COP'], PE:['Perú','PEN'], AR:['Argentina','ARS'], CL:['Chile','CLP'],
    EC:['Ecuador','USD'], GT:['Guatemala','GTQ'], DO:['República Dominicana','DOP'], BO:['Bolivia','BOB'],
    HN:['Honduras','HNL'], SV:['El Salvador','USD'], NI:['Nicaragua','NIO'], CR:['Costa Rica','CRC'],
    PA:['Panamá','USD'], PY:['Paraguay','PYG'], UY:['Uruguay','UYU'], VE:['Venezuela','USD'],
    PR:['Puerto Rico','USD'], US:['Estados Unidos','USD'], ES:['España','EUR']
  },
  FUSOS: {
    'America/Bogota':'CO','America/Lima':'PE','America/Santiago':'CL','America/Punta_Arenas':'CL','America/Guayaquil':'EC',
    'America/Guatemala':'GT','America/Santo_Domingo':'DO','America/La_Paz':'BO','America/Tegucigalpa':'HN','America/El_Salvador':'SV',
    'America/Managua':'NI','America/Costa_Rica':'CR','America/Panama':'PA','America/Asuncion':'PY','America/Montevideo':'UY',
    'America/Caracas':'VE','America/Puerto_Rico':'PR','Europe/Madrid':'ES','America/New_York':'US','America/Chicago':'US',
    'America/Denver':'US','America/Los_Angeles':'US','America/Phoenix':'US','America/Mexico_City':'MX','America/Cancun':'MX',
    'America/Merida':'MX','America/Monterrey':'MX','America/Chihuahua':'MX','America/Ciudad_Juarez':'MX','America/Mazatlan':'MX',
    'America/Hermosillo':'MX','America/Tijuana':'MX','America/Matamoros':'MX','America/Buenos_Aires':'AR'
  },

  GASTOS: {
    comida:['🍲','Comida'], casa:['🏠','Casa y renta'], servicios:['💡','Luz, agua, internet'], transporte:['🚌','Transporte'],
    familia:['👨‍👩‍👧','Hijos y familia'], salud:['💊','Salud'], deudas:['💳','Deudas'], antojos:['🥤','Antojos y salidas'],
    ropa:['👕','Ropa'], dar:['🙏','Diezmo y ofrenda'], negocio:['📦','Materiales del negocio'], otros:['🧾','Otros']
  },
  INGRESOS: { salario:['💼','Salario'], extra:['🌱','Ingreso extra'], ayuda:['🤝','Ayuda o remesa'], otroi:['💰','Otro ingreso'] },

  PILARES: {
    1:{n:'Sabiduría', e:'🧭', raiz:'La raíz es la falta de claridad', d:'El dinero entra, pero no sabes bien adónde se va. No es que administres mal: es que nadie puede ordenar lo que no ve.', paso:'Anota cada gasto durante 7 días, sin juzgarte. Solo mirar ya cambia decisiones.'},
    2:{n:'Diligencia', e:'🛠️', raiz:'La raíz es un esfuerzo sin dirección', d:'Trabajas mucho, pero las horas no siempre van a lo que da fruto. Más cansancio no es lo mismo que más ingreso.', paso:'Elige una sola tarea que mejore tus ingresos y dale tus mejores 30 minutos del día.'},
    3:{n:'Granero', e:'🏺', raiz:'La raíz es vivir sin reserva', d:'Todo lo que llega se va, así que cualquier imprevisto se convierte en crisis o en deuda nueva.', paso:'Separa una cantidad pequeña el mismo día que recibes dinero, antes de gastar.'},
    4:{n:'Libertad', e:'⛓️', raiz:'La raíz son las deudas', d:'Una parte de tu dinero ya tiene dueño antes de llegar a tus manos. Por eso sientes que trabajas solo para pagar.', paso:'Escribe la lista completa de lo que debes. Y desde hoy, ninguna deuda nueva.'},
    5:{n:'Generosidad', e:'🙏', raiz:'La raíz es el miedo a que no alcance', d:'O das con culpa y te desordenas, o no das por temor. En los dos casos el dinero decide por ti.', paso:'Decide con calma cuánto quieres dar este mes y ponlo en tu presupuesto.'},
    6:{n:'Multiplicación', e:'🌾', raiz:'La raíz es depender de un solo ingreso', d:'Aunque recortes gastos, hay un punto donde ya no hay más que recortar. Te falta otra fuente, aunque sea pequeña.', paso:'Haz el test de talentos y elige una sola idea para probar esta semana.'},
    7:{n:'Legado', e:'👨‍👩‍👧', raiz:'La raíz es cargar el dinero en soledad', d:'En casa no se habla de dinero, o se habla peleando. Sin un acuerdo, cada uno rema para un lado distinto.', paso:'Invita a tu familia a una conversación de 15 minutos, sin reclamos.'}
  },

  // 1 pergunta por pilar. A ordem das respostas vale 0, 1, 2 e 3 pontos.
  DIAGNOSTICO: [
    {p:1, q:'Si te pregunto cuánto gastaste la semana pasada…', o:['No tengo idea','Tengo una idea vaga','Lo sé más o menos bien','Lo tengo anotado']},
    {p:4, q:'¿Cómo estás con las deudas?', o:['Debo y estoy atrasado','Pago solo el mínimo','Pago bien, con un plan','No tengo deudas']},
    {p:3, q:'Si mañana dejas de recibir dinero, ¿cuánto aguantas?', o:['Ni una semana','Unas dos semanas','Más o menos un mes','Tres meses o más']},
    {p:6, q:'¿De dónde viene el dinero de tu casa?', o:['Hoy no hay un ingreso fijo','De una sola fuente','De una, y a veces algo extra','De dos o más fuentes']},
    {p:2, q:'¿Cómo usas tu tiempo para mejorar tus ingresos?', o:['Termino el día sin energía','Lo intento, pero lo dejo','Avanzo algunos días','Tengo un horario y lo cumplo']},
    {p:5, q:'Cuando quieres dar o ayudar a alguien…', o:['No puedo, y me duele','Doy y después me falta','Doy cuando sobra','Lo tengo planeado cada mes']},
    {p:7, q:'¿Cómo se habla de dinero en tu casa?', o:['Con peleas o silencio','Solo cuando hay problemas','A veces, con calma','Decidimos juntos']}
  ],
  PAZ: {q:'Última: ¿qué te quita más la paz hoy?', o:[[4,'⛓️','Las deudas y los intereses'],[3,'🏺','No logro ahorrar nada'],[1,'🧭','No sé adónde se va mi dinero'],[6,'🌾','Gano poco y no veo cómo crecer'],[7,'👨‍👩‍👧','El futuro de mi familia']]},

  // 7 pilares x 3 dias = 21. O plano começa pelo pilar mais fraco da pessoa.
  // ir: tela do app onde a tarefa se faz.
  PLAN: {
    1:[
      {t:'El mapa de tu dinero', v:'Considera atentamente el aspecto de tus ovejas; pon tu corazón a tus rebaños.', r:'Proverbios 27:23', l:'El pastor sabio no adivina cuántas ovejas tiene: las mira una por una. Con tu dinero es igual. Hoy no hay que arreglar nada, solo mirar.', h:'Anota tus gastos de hoy y los de ayer que recuerdes. No importa si falta alguno.', o:'Señor, dame ojos para ver con verdad y sin vergüenza lo que has puesto en mis manos.', ir:'dinero', b:'Anotar mis gastos'},
      {t:'Los gastos que no se ven', v:'¿Cuál de vosotros, queriendo edificar una torre, no cuenta primero sentado los gastos, si tiene lo que necesita para acabarla?', r:'Lucas 14:28', l:'Pocas veces nos hunde un gasto grande. Suelen ser los pequeños que se repiten: la recarga, el refresco, la suscripción olvidada.', h:'Encuentra 3 gastos pequeños que repites y elige uno para pausar durante 7 días.', o:'Padre, enséñame a distinguir lo que necesito de lo que solo me distrae.', ir:'dinero', b:'Ver mis gastos'},
      {t:'Un límite que te cuida', v:'Sabiduría ante todo: adquiere sabiduría: y ante toda tu posesión adquiere inteligencia.', r:'Proverbios 4:7', l:'Un presupuesto no es un castigo. Es decidir antes, con calma, para no decidir después con prisa.', h:'Pon un límite mensual a las dos categorías donde más gastas.', o:'Dios, dame sabiduría para decidir bien y constancia para cumplirlo.', ir:'limites', b:'Poner mis límites'}
    ],
    2:[
      {t:'Trabajo que da fruto', v:'En toda labor hay fruto: mas la palabra de los labios solamente empobrece.', r:'Proverbios 14:23', l:'Hay tareas que solo cansan y otras que abren puertas. La diligencia es saber a cuáles darles tus mejores horas.', h:'Escribe todo lo que hiciste ayer. Marca lo que trajo dinero o te acercó a traerlo.', o:'Señor, bendice el trabajo de mis manos y muéstrame dónde ponerlas.'},
      {t:'La lección de la hormiga', v:'Ve a la hormiga, oh perezoso, mira sus caminos, y sé sabio.', r:'Proverbios 6:6', l:'La hormiga no hace nada enorme. Hace algo pequeño todos los días y lo hace a tiempo.', h:'Reserva 30 minutos fijos al día, a la misma hora, para mejorar tus ingresos. Pon una alarma.', o:'Padre, hazme constante en lo pequeño.'},
      {t:'Que tu trabajo hable', v:'¿Has visto hombre solícito en su obra? delante de los reyes estará.', r:'Proverbios 22:29', l:'Cumplir la hora, entregar limpio, responder con amabilidad: eso te diferencia más que cualquier publicidad.', h:'Pregunta a una persona de confianza: “¿Qué hago bien?”. Guarda la respuesta, te servirá para ofrecerte.', o:'Dios, que lo que hago con mis manos hable bien de ti.'}
    ],
    3:[
      {t:'Tu primer puñado de trigo', v:'Tesoro codiciable y pingüe hay en la casa del sabio; mas el hombre insensato lo disipará.', r:'Proverbios 21:20', l:'Guardar no empieza cuando sobra. Empieza con una cantidad tan pequeña que no te duela. El hábito vale más que el monto.', h:'Elige una meta para tu granero y guarda hoy tu primera cantidad, aunque sean unas monedas.', o:'Señor, recibe este comienzo pequeño y enséñame a cuidarlo.', ir:'granero', b:'Abrir mi granero'},
      {t:'El plan de José', v:'Y esté aquella provisión en depósito para el país, para los siete años del hambre.', r:'Génesis 41:36', l:'José no esperó la crisis para prepararse. Guardó en los años buenos lo que sostuvo a todos en los malos.', h:'Decide un día fijo para guardar: el mismo día que recibes dinero, antes de pagar lo demás.', o:'Padre, ayúdame a preparar hoy la paz de mañana.', ir:'granero', b:'Guardar en mi granero'},
      {t:'Un lugar seguro', v:'Disminuiránse las riquezas de vanidad: empero multiplicará el que allega con su mano.', r:'Proverbios 13:11', l:'El dinero que está a la mano se gasta. Tu reserva necesita un lugar separado: una cuenta aparte o un sobre que guarde alguien de confianza.', h:'Separa tu reserva del dinero diario. Revisa que ese lugar no te cobre comisiones.', o:'Dios, dame dominio propio para no tocar lo que guardo con propósito.'}
    ],
    4:[
      {t:'La lista honesta', v:'El rico se enseñoreará de los pobres; y el que toma prestado, siervo es del que empresta.', r:'Proverbios 22:7', l:'Las deudas pesan más cuando están solo en la cabeza. En una lista dejan de ser un monstruo y pasan a ser números.', h:'Registra todas tus deudas: a quién, cuánto debes y cuánto pagas al mes. También las de familia y amigos.', o:'Señor, quito el miedo y la vergüenza. Dame valor para mirar y orden para avanzar.', ir:'deudas', b:'Escribir mis deudas'},
      {t:'Cuál pagar primero', v:'No des sueño a tus ojos, ni a tus párpados adormecimiento. Escápate como el corzo de la mano del cazador.', r:'Proverbios 6:4-5', l:'Paga el mínimo de todas y pon todo lo extra en una sola. Empezar por la más pequeña te da una victoria rápida. Si una cobra intereses muy altos, esa puede ir primero.', h:'Elige tu deuda número uno y define cuánto extra le pondrás este mes.', o:'Padre, dame la firmeza del que corre hacia su libertad.', ir:'deudas', b:'Ver el orden'},
      {t:'Una llamada que ayuda', v:'No debáis a nadie nada, sino amaros unos a otros.', r:'Romanos 13:8', l:'Muchos acreedores prefieren un acuerdo a no cobrar nada. Quien llama primero y con una propuesta clara suele negociar mejor.', h:'Contacta a un acreedor y pide una cuota menor, más plazo o menos intereses. Pide el acuerdo por escrito.', o:'Dios, pon palabras claras en mi boca y gracia delante de quien me escuche.'}
    ],
    5:[
      {t:'Dar sin desordenarte', v:'Cada uno dé como propuso en su corazón: no con tristeza, o por necesidad; porque Dios ama el dador alegre.', r:'2 Corintios 9:7', l:'Dar es una decisión del corazón, no de la presión. Cuando lo planeas, das con alegría y sin dejar vacía tu mesa.', h:'Decide cuánto quieres dar este mes y ponlo como límite en “Diezmo y ofrenda”.', o:'Señor, haz mi corazón generoso y mi mano ordenada.', ir:'limites', b:'Ponerlo en mi plan'},
      {t:'Lo que tienes además del dinero', v:'Hay quienes reparten, y les es añadido más: y hay quienes son escasos más de lo que es justo, mas vienen a pobreza.', r:'Proverbios 11:24', l:'Tu tiempo, tu oído y lo que sabes hacer también son siembra. La generosidad no espera a que haya dinero.', h:'Ayuda hoy a alguien con algo que no cueste dinero.', o:'Padre, muéstrame a quién puedo servir hoy con lo que ya tengo.'},
      {t:'Aprender a decir “no puedo”', v:'No estés entre los que tocan la mano, entre los que fían por deudas.', r:'Proverbios 22:26', l:'Prestar o salir de fiador por culpa no es generosidad. Decir “no puedo” con cariño también cuida la relación.', h:'Escribe una frase amable para cuando te pidan un préstamo que no puedes dar.', o:'Dios, dame amor para ayudar y sabiduría para poner límites.'}
    ],
    6:[
      {t:'Los talentos que ya tienes', v:'Bien, buen siervo y fiel; sobre poco has sido fiel, sobre mucho te pondré.', r:'Mateo 25:21', l:'El señor de la parábola no preguntó cuánto recibió cada uno, sino qué hizo con ello. Empieza por lo que ya sabes hacer.', h:'Haz el test de talentos y mira qué ideas van contigo.', o:'Señor, abre mis ojos a los dones que ya me diste.', ir:'talentos', b:'Hacer el test'},
      {t:'Una prueba pequeña', v:'Reparte a siete, y aun a ocho: porque no sabes el mal que vendrá sobre la tierra.', r:'Eclesiastés 11:2', l:'No renuncies a nada ni pidas prestado para empezar. Prueba con lo mínimo, mira si alguien compra y aprende.', h:'Elige una sola idea y completa su primer paso hoy.', o:'Padre, quita el temor al comienzo pequeño.', ir:'ideas', b:'Elegir una idea'},
      {t:'Precio justo, ganancia real', v:'Gustó que era buena su granjería: su candela no se apagó de noche.', r:'Proverbios 31:18', l:'Vender mucho no sirve si no queda ganancia. La mujer de Proverbios 31 revisaba que su negocio valiera la pena.', h:'Usa la calculadora de tu idea: costo, precio y lo que te queda de verdad.', o:'Dios, que mi ganancia sea honesta y mi trabajo tenga su fruto.', ir:'ideas', b:'Calcular mi ganancia'}
    ],
    7:[
      {t:'La conversación en familia', v:'Mejores son dos que uno; porque tienen mejor paga de su trabajo.', r:'Eclesiastés 4:9', l:'Una casa avanza cuando todos saben hacia dónde va. No es para reclamar el pasado, sino para acordar el próximo paso.', h:'Dediquen 15 minutos a responder juntos: “¿Qué queremos lograr en 3 meses?”. Si vives solo, compártelo con alguien de confianza.', o:'Señor, trae unidad y palabras suaves a mi casa.'},
      {t:'Listos para lo inesperado', v:'Con sabiduría se edificará la casa, y con prudencia se afirmará.', r:'Proverbios 24:3', l:'Proteger a tu familia también es tener los papeles a mano y saber a quién llamar.', h:'Junta en un solo lugar documentos, números de emergencia y datos importantes. Avisa a alguien dónde están.', o:'Padre, cuida mi casa y dame prudencia para prepararla.'},
      {t:'Lo que quieres dejar', v:'El bueno dejará herederos a los hijos de los hijos.', r:'Proverbios 13:22', l:'La herencia más duradera no siempre es dinero. Un hijo que aprende a guardar, trabajar y dar ya recibió mucho.', h:'Escribe una carta corta: qué quieres que tu familia aprenda de ti sobre el dinero y la fe.', o:'Dios, que lo que siembro hoy alcance a los que vienen después.'}
    ]
  },

  /* ---------- IDEAS DE INGRESO ----------
     cap: 0 casi nada · 1 poco · 2 algo de capital    tie: 1 pocas horas/sem · 2 medias · 3 muchas
     hab: habilidades do teste    casa: dá para fazer de casa
     nombre/lugar: nome por país (se faltar, usa o padrão)
     videos: buscas prontas no YouTube. Para fixar um vídeo escolhido por você:
             ['Título', 'https://www.youtube.com/watch?v=XXXX']                      */
  IDEAS: [
    {id:'vaso', e:'🍰', t:'Pasteles en vaso', nombre:{CO:'Tortas en vaso',VE:'Tortas en vaso',AR:'Postres en vaso',CL:'Postres en vaso',UY:'Postres en vaso',PE:'Tortas en vaso',ES:'Tartas en vaso'},
      s:'Capas de bizcocho y crema que antojan con una foto', cap:1, tie:2, hab:['cocina','ventas'], casa:true,
      por:'De un solo bizcocho salen muchas porciones, no necesitas decorar como pastelero y el cliente compra por antojo. Se vende en oficinas, escuelas, la iglesia y por WhatsApp.',
      mat:['Un bizcocho sencillo','Crema o dulce de leche','Vasos transparentes con tapa','Cucharitas y etiquetas','Refrigerador'],
      pasos:['Elige solo 2 sabores. Por ejemplo: chocolate y tres leches.','Suma el costo de todo, también vaso, tapa, cuchara y gas.','Haz 6 vasos de prueba y pide una opinión sincera.','Toma la foto junto a una ventana, con las capas a la vista.','Publica en tu estado de WhatsApp y abre pedidos para un día fijo.','Cobra por adelantado, o la mitad, para no perder material.','Entrega, pide una foto al cliente y abre la siguiente fecha.'],
      trucos:['Vende por fecha: “Entrego el viernes, quedan 12”. Solo si es verdad.','Ofrece caja de 4 con un pequeño descuento.','Escribe en la etiqueta la fecha de elaboración.'],
      msg:'¡Hola! 🍰 Este viernes entrego pasteles en vaso hechos en casa. Sabores: chocolate y tres leches. ¿Te aparto uno? Los pedidos cierran el jueves.',
      ojo:'Mantén el frío todo el tiempo e informa si lleva leche, huevo o nueces. Consulta qué permiso pide tu municipio para vender alimentos.',
      calc:['Costo de cada vaso','Precio de venta','Vasos por semana'],
      videos:[['Pasteles en vaso para vender','pasteles en vaso para vender receta paso a paso'],['Cómo calcular el costo','como calcular costo de postres para vender'],['Fotos de postres con el celular','como fotografiar postres con celular']]},

    {id:'market', e:'📸', t:'Comprar mal fotografiado y revender bien', s:'Cosas buenas con fotos malas en Facebook Marketplace', cap:1, tie:2, hab:['ventas','celular'], casa:false,
      por:'Mucha gente publica cosas buenas con una foto oscura, borrosa o sin descripción. Casi nadie las ve, así que se venden baratas. Tú las compras, las limpias y las presentas como merecen.',
      mat:['Celular con buena cámara','Paño, jabón y limpiador','Una sábana o pared clara','Dinero para una sola compra pequeña'],
      pasos:['Elige un solo tipo de producto: sillas, bicicletas de niño, licuadoras o herramientas.','Mira a cuánto se venden los que tienen buena foto. Ese es tu precio de referencia.','Busca anuncios con foto oscura, título corto (“vendo mesa”) o muchos días publicados.','Pide más fotos, pregunta los defectos y ofrece con respeto. Compra solo si te deja ganancia.','Revísalo y pruébalo antes de pagar. Después límpialo a fondo.','Toma 6 fotos con luz de día: frente, lados, detalle, medida y cualquier defecto.','Publica con un título completo y responde rápido.'],
      antes:['Vendo mesa','Foto de noche, con ropa encima','“Interesados al inbox”'],
      despues:['Mesa de madera para 4 · 120 × 80 cm · lista para usar','Luz de día, fondo limpio, 6 fotos','Medidas, estado real, zona de entrega y precio'],
      trucos:['Títulos con lo que la gente busca: producto + material + medida.','Empieza con cosas pequeñas que puedas cargar.','Prueba palabras mal escritas al buscar: “visicleta”, “labadora”. Ahí hay menos competencia.'],
      msg:'Hola, buen día. Me interesa lo que publicas. ¿Sigue disponible? ¿Me puedes enviar una foto con luz y decirme si tiene algún detalle? Puedo pasar hoy mismo a recogerlo.',
      ojo:'Reúnete en un lugar público y de día. Nunca envíes anticipos a desconocidos. Desconfía de celulares o bicis demasiado baratos: pueden ser robados. Muestra siempre los defectos y usa tus propias fotos.',
      calc:['Precio de compra + limpieza','Precio de reventa','Piezas por semana'],
      videos:[['Revender en Marketplace','como revender en facebook marketplace desde cero'],['Fotos de producto con el celular','fotos de productos con celular luz natural'],['Restaurar muebles fácil','restaurar muebles usados para vender facil']]},

    {id:'tanda', e:'🔄', t:'Tanda', nombre:{MX:'Tanda',CO:'Cadena de ahorro',PE:'Junta',BO:'Pasanaku',DO:'San',VE:'San',CL:'Polla',GT:'Cuchubal',SV:'Cuchubal',HN:'Cuchubal',ES:'Tanda o ahorro en grupo'},
      s:'Ahorro en grupo para juntar tu primer capital', cap:1, tie:1, hab:['ventas','cuidar'], casa:true, calcTipo:'tanda',
      por:'Un grupo de confianza aporta lo mismo cada semana o mes, y cada vez lo recibe una persona. No es una ganancia: recibes lo mismo que pusiste. Sirve para obligarte a ahorrar y juntar capital sin intereses.',
      mat:['De 5 a 10 personas que conozcas bien','Una lista con turnos y fechas','Un grupo de WhatsApp'],
      pasos:['Define para qué quieres el dinero: materiales, una herramienta o pagar una deuda.','Invita solo a gente cumplida y con ingreso estable. Mejor pocos y confiables.','Acuerden aporte, frecuencia y qué pasa si alguien se atrasa.','Sorteen los turnos delante de todos y escriban la lista.','Cada persona envía su comprobante al grupo.','El turno se entrega completo el mismo día.','Cuando te toque, usa el dinero solo para lo que decidiste.'],
      trucos:['Tu aporte debe caber en el presupuesto aun en un mes malo.','Los turnos finales funcionan como ahorro. Los primeros, como un préstamo sin intereses.','Empieza con una ronda corta.'],
      msg:'¡Hola! Estoy armando un grupo de ahorro con gente de confianza. Seríamos 8, con un aporte fijo por quincena, y cada fecha recibe uno. Los turnos se sortean delante de todos. ¿Te interesa? Te paso las reglas por escrito.',
      ojo:'Si te prometen recibir más de lo que pones o te piden invitar gente para cobrar (telar, flor, mandala, célula), es una pirámide: no entres. En una tanda, si alguien deja de pagar puedes perder dinero, y normalmente no hay protección legal.',
      videos:[['Cómo organizar una tanda','como organizar una tanda de ahorro reglas'],['Cómo reconocer una pirámide','como reconocer estafa piramidal telar de la abundancia']]},

    {id:'comida', e:'🫔', t:'Comida por encargo', nombre:{MX:'Tamales y antojitos por encargo',CO:'Empanadas y arepas por encargo',VE:'Arepas y tequeños por encargo',AR:'Empanadas por encargo',CL:'Empanadas por encargo',BO:'Salteñas por encargo',GT:'Tamales por encargo',SV:'Pupusas por encargo',HN:'Baleadas por encargo'},
      s:'Tu mejor receta, un día a la semana', cap:1, tie:2, hab:['cocina'], casa:true,
      por:'Todos comen y no todos tienen tiempo de cocinar. Con encargos cocinas solo lo que ya está pedido, así no tiras comida ni dinero.',
      mat:['Tu receta más elogiada','Empaques para llevar','Una lista de pedidos'],
      pasos:['Elige un solo platillo, el que siempre te piden.','Calcula el costo por porción con todo incluido.','Escoge un día fijo, por ejemplo el sábado.','Avisa a 20 conocidos por WhatsApp, uno por uno.','Cierra pedidos un día antes y compra solo lo necesario.','Entrega puntual, caliente y bien empacado.','Pregunta qué mejorar y abre la lista de la próxima semana.'],
      trucos:['Vende paquete familiar además de la porción suelta.','Ofrece congelados: la gente guarda para otro día.','Oficinas y talleres compran en grupo.'],
      msg:'¡Hola! Este sábado preparo comida casera por encargo. Recibo pedidos hasta el viernes a mediodía y puedo entregar en la zona. ¿Te anoto una orden?',
      ojo:'Cuida la higiene y la temperatura. Consulta los permisos para vender alimentos en tu municipio.',
      calc:['Costo por porción','Precio por porción','Porciones por semana'],
      videos:[['Vender comida desde casa','vender comida por encargo desde casa como empezar'],['Costo de un platillo','como sacar el costo de un platillo para vender']]},

    {id:'desayuno', e:'🎁', t:'Desayunos y detalles sorpresa', s:'Cajas para cumpleaños y fechas especiales', cap:1, tie:2, hab:['cocina','manos','ventas'], casa:true,
      por:'Cumpleaños hay todos los días y quien vive lejos quiere estar presente. El cliente paga por la emoción y la presentación, no solo por la comida.',
      mat:['Caja o bandeja','Fruta, pan y bebida','Globo, moño y tarjeta','Transporte para entregar'],
      pasos:['Arma 2 opciones: sencilla y especial.','Haz una de muestra y tómale fotos con luz de día.','Suma caja, adornos y entrega en el costo.','Publica pensando en la próxima fecha: cumpleaños, Día de la Madre, graduación.','Pide el pago antes de comprar el material.','Entrega a la hora exacta y graba el momento solo con permiso.','Anota la fecha del cliente para escribirle el próximo año.'],
      trucos:['Quienes trabajan en otro país son buenos clientes: envían el regalo a su familia.','La tarjeta escrita a mano marca la diferencia.'],
      msg:'¡Hola! 🎁 Preparo desayunos sorpresa con entrega a domicilio. Incluyen comida, globo y tarjeta con tu mensaje. ¿Tienes algún cumpleaños cerca? Te envío fotos y precios.',
      ojo:'No aceptes más pedidos de los que puedes entregar temprano. Llegar tarde arruina la sorpresa.',
      calc:['Costo de cada caja + entrega','Precio de venta','Cajas por semana'],
      videos:[['Desayunos sorpresa','como hacer desayunos sorpresa para vender'],['Decorar cajas de regalo','decorar cajas de regalo faciles para vender']]},

    {id:'ropa', e:'👗', t:'Ropa de segunda bien presentada', nombre:{MX:'Ropa de paca seleccionada',GT:'Ropa de paca seleccionada',HN:'Ropa de bulto seleccionada',CL:'Ropa americana seleccionada',AR:'Feria americana en línea',DO:'Ropa de paca seleccionada'},
      s:'Pocas prendas buenas, lavadas y con medidas', cap:1, tie:2, hab:['ventas','celular'], casa:true,
      por:'Comprar una paca completa es arriesgado porque no sabes qué trae. Es más seguro escoger prendas una por una, lavarlas, plancharlas y venderlas por WhatsApp con medidas claras.',
      mat:['10 prendas elegidas','Plancha y ganchos','Cinta métrica','Pared clara para fotos'],
      pasos:['Empieza con lo que ya no usas en casa. Costo: casi cero.','Elige un público: niños, uniforme de trabajo o vestidos.','Lava, quita bolitas, cose botones y plancha.','Toma foto de frente, espalda, etiqueta y detalle.','Escribe talla y medidas en centímetros.','Publica 10 prendas juntas a una hora fija.','Con lo que ganes, compra las siguientes 10.'],
      trucos:['La ropa de niño rota rápido: ofrece lotes por edad.','Arma conjuntos completos, se venden mejor que piezas sueltas.'],
      msg:'¡Hola! Hoy a las 7 publico 10 prendas seleccionadas, lavadas y con medidas. Una sola pieza de cada una. ¿Te agrego a la lista para que las veas primero?',
      ojo:'Muestra manchas o detalles antes de vender. No vendas imitaciones como si fueran de marca.',
      calc:['Costo por prenda','Precio de venta','Prendas por semana'],
      videos:[['Vender ropa usada en línea','como vender ropa de segunda mano por whatsapp'],['Fotos de ropa con el celular','como tomar fotos de ropa para vender con celular']]},

    {id:'limpieza', e:'🧽', t:'Limpieza por horas', s:'Casas, oficinas y entregas de departamento', cap:0, tie:2, hab:['limpieza','manos'], casa:false,
      por:'Requiere muy poca inversión y, si el cliente queda contento, te vuelve a llamar cada semana. Un cliente fijo vale más que diez de una sola vez.',
      mat:['Productos básicos o los del cliente','Guantes','Una lista de tareas'],
      pasos:['Define qué incluye tu servicio y qué se cobra aparte.','Pregunta cuánto se cobra en tu zona y fija tu tarifa.','Pide a un conocido que sea tu primer cliente y te recomiende.','Toma fotos de antes y después, con permiso.','Escribe a administradores de edificios y grupos vecinales.','Llega puntual y repasa la lista antes de irte.','Ofrece un día fijo por semana o quincena.'],
      trucos:['Horno, refrigerador y ventanas se cobran como extra.','La limpieza de mudanza suele pagarse mejor.'],
      msg:'Hola, ofrezco limpieza de casas y oficinas por horas, con puntualidad y referencias. Tengo un espacio disponible esta semana. ¿Le gustaría que le envíe lo que incluye y el precio?',
      ojo:'Nunca mezcles cloro con amoniaco, vinagre u otros limpiadores: produce gases tóxicos. Avisa a alguien dónde vas a trabajar.',
      calc:['Costo por servicio (productos y pasaje)','Precio por servicio','Servicios por semana'],
      videos:[['Empezar en limpieza','como empezar servicio de limpieza de casas'],['Cuánto cobrar','cuanto cobrar por limpieza de casas']]},

    {id:'unas', e:'💅', t:'Uñas y belleza a domicilio', s:'Aprende un servicio y repite clientas', cap:1, tie:2, hab:['manos','belleza'], casa:true,
      por:'Las clientas vuelven cada pocas semanas y recomiendan entre amigas. Puedes empezar con manicure sencillo y sumar técnicas con el tiempo.',
      mat:['Kit básico de manicure','Esmaltes en 6 colores','Desinfectante para instrumentos'],
      pasos:['Practica con 5 familiares o amigas.','Elige un servicio sencillo que ya te salga bien.','Aprende a desinfectar tus instrumentos correctamente.','Toma fotos cercanas, con luz de día.','Ofrece un precio de apertura a las primeras 5 clientas.','Agenda la próxima cita antes de despedirte.','Con lo ganado, compra mejor material.'],
      trucos:['Atiende a dos amigas en la misma visita y ahorras pasaje.','Anota el color y la fecha de cada clienta.'],
      msg:'¡Hola! 💅 Estoy haciendo manicure a domicilio con precio de apertura para mis primeras 5 clientas. Tengo espacio el jueves y el sábado. ¿Te aparto un horario?',
      ojo:'Desinfecta todo entre clientas y no trabajes sobre piel lastimada. Para acrílico o gel, toma antes una capacitación.',
      calc:['Costo por servicio','Precio por servicio','Clientas por semana'],
      videos:[['Manicure para principiantes','manicure para principiantes paso a paso'],['Desinfectar instrumentos','como desinfectar instrumentos de manicure']]},

    {id:'redes', e:'📱', t:'Fotos y WhatsApp para negocios del barrio', s:'Ayuda a la tienda de la esquina a verse bien', cap:0, tie:1, hab:['celular','ventas'], casa:true,
      por:'Muchos negocios pequeños no tienen catálogo, horario ni fotos claras en internet. Con tu celular puedes dejarles todo listo en una tarde.',
      mat:['Celular','Internet','WhatsApp Business del cliente'],
      pasos:['Haz una lista de 10 negocios cercanos con fotos malas o sin fotos.','Toma 3 fotos de muestra para uno de ellos.','Visítalo y enséñale el antes y el después.','Ofrece un paquete: 15 fotos + catálogo de WhatsApp + horario en Google.','Cobra la mitad al empezar.','Entrega y enseña a usarlo en 15 minutos.','Propón una actualización mensual.'],
      trucos:['Empieza por comida, belleza y ferreterías.','Habla de más mensajes de clientes, no de “marketing”.'],
      msg:'Hola, soy vecino del barrio. Tomé unas fotos de muestra para su negocio y me gustaría enseñárselas sin compromiso. También puedo armarle el catálogo de WhatsApp. ¿Cuándo puedo pasar 5 minutos?',
      ojo:'No prometas cantidad de ventas ni pidas contraseñas. Trabaja junto al dueño, desde su celular.',
      calc:['Costo por cliente (pasaje, datos)','Precio del paquete','Clientes por semana'],
      videos:[['Catálogo de WhatsApp Business','como hacer catalogo en whatsapp business'],['Fotos de comida con el celular','fotos de comida con celular para negocio']]},

    {id:'clases', e:'✏️', t:'Apoyo con tareas y clases', s:'Lectura, matemáticas o lo que domines', cap:0, tie:1, hab:['cuidar','ensenar'], casa:true,
      por:'Muchos padres llegan tarde o no recuerdan los temas. Con dos o tres niños en la misma hora ganas más y cada familia paga menos.',
      mat:['Cuaderno y lápices','Una mesa tranquila','Los libros de la escuela'],
      pasos:['Elige la edad y materia que dominas.','Habla con 5 familias que ya te conocen.','Ofrece una primera clase de prueba.','Pregunta en qué se atora el niño y anota su avance.','Junta grupos pequeños del mismo grado.','Envía a los padres un mensaje breve cada semana.','Fija días y pago mensual.'],
      trucos:['La temporada de exámenes es el mejor momento para ofrecerte.','También puedes enseñar celular a adultos mayores.'],
      msg:'¡Hola! Estoy dando apoyo con tareas a niños de primaria, en grupos pequeños, dos tardes por semana. La primera clase es de prueba. ¿Le interesaría para su hijo o hija?',
      ojo:'Trabaja en un espacio visible, con conocimiento y permiso de los padres.',
      calc:['Costo por clase','Precio por alumno','Alumnos-clase por semana'],
      videos:[['Dar clases particulares','como empezar a dar clases particulares a niños'],['Enseñar a leer','como enseñar a leer a un niño paso a paso']]}
  ],

  TALENTOS: [
    {k:'hab', q:'¿Qué se te da mejor?', o:[['cocina','🍳','Cocinar'],['ventas','🗣️','Hablar y vender'],['manos','✂️','Trabajar con las manos'],['celular','📱','Usar el celular y tomar fotos'],['cuidar','🤗','Cuidar y enseñar'],['limpieza','🧽','Limpiar y ordenar']]},
    {k:'tie', q:'¿Cuánto tiempo tienes por semana?', o:[[1,'⏱️','Menos de 5 horas'],[2,'🕰️','De 5 a 15 horas'],[3,'📅','Más de 15 horas']]},
    {k:'cap', q:'¿Con cuánto puedes empezar sin pedir prestado?', o:[[0,'🪙','Con casi nada'],[1,'💵','Con un poco'],[2,'💰','Tengo algo guardado']]},
    {k:'casa', q:'¿Dónde prefieres trabajar?', o:[['casa','🏠','Desde mi casa'],['fuera','🚶','Puedo salir'],['igual','👌','Me da igual']]}
  ]
};
