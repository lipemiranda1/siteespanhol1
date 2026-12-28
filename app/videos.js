/* =====================================================================
   PLAYLISTS DO YOUTUBE + IDEIAS COM IA + INVESTIR
   Playlists abertas e conferidas em dezembro de 2026, todas em espanhol.
   Para trocar uma: mude só o código que vem depois de "list=" no link do YouTube.
   ===================================================================== */
(function(C){
  // chave: [título mostrado, canal, código da playlist]
  var P = C.PLAYLISTS = {
    vaso:['Pasteles y postres en vaso para vender','Selección de varios canales','PL3Albs2Oxw70NzHvJg524rignrvar0dS4'],
    vaso2:['Postres económicos para venta','Recetas Alin Amor','PLNopn_RK1jn7cbsLhLykcCBqrGAOT3279'],
    comida:['Recetas de comida para negocio','Chely Ideas de negocio','PLdfU4B5O77I-Grp0VwQM9pWKZ9il0kTZr'],
    costos:['Costos y ganancias en negocios de comida','Cursos EMCEBAR','PLRt1Fij6ssild8B-F28WFxO28ONPx2C4K'],
    pan:['Panadería mexicana paso a paso','Monica Recetas y Mas','PLMKb3I_BDCVpXvUnIjZhEHoeoCRFLX7gg'],
    desayuno:['Curso de desayunos sorpresa','Manualidades para Regalar y Decorar','PLwvvEs76Sc-0Qj2ZyjHXgBx09tIQcwg3n'],
    market:['Cómo vender en Facebook Marketplace','Gabriel Emprende','PLJQMkOXvxHZBBAuhaZn8m0RgdhtBvo6gQ'],
    revender:['Qué comprar y revender','Imagina Negocio','PLSAkxqXvLy_eN23aK4HuKwxGceObwctNR'],
    muebles:['Restaurar y pintar muebles de madera','totaldeco','PLFgrRWwInPYY6GsG-OJE_YxSaKpXiZgMp'],
    foto:['Fotos de producto con el celular','David Jilkyns','PLwBG0zVXvzGAQRvfFPSFIPkp8J9WqmOrt'],
    ropa:['Vender ropa usada','Selección de varios canales','PLvp7aDvD3Iuhu-79hjVQ_X3T9YyN7yLYR'],
    limpieza:['Crear tu negocio de limpieza de casas','Instituto de Limpieza Profesional','PL8CiIXpTX2RI9pk-PNYhW80qXYskF_R7T'],
    unas:['Curso de uñas desde cero','Yoselin Suárez','PL-kb9cx4aYj7kzSDa0jXyltqWstFo0O_y'],
    unas2:['Curso de manicura paso a paso','I am Dani DIY Nails','PL1ZOnU9l0nooXIhc2x3nv9ChcNqgEea_9'],
    barber:['Curso de barbería desde cero','Mundo barber','PLdpLJhfOfj-Q11RzfKaazQ0PtgR3ciYTz'],
    redes:['Curso de community manager','Elevación Digital','PLrKeU0ffDxGB0seUaK9o_n5As4uTG3cjy'],
    whats:['Vender por WhatsApp','Gonzalo de la Campa','PLO6khbE9yTa8RZBFH5kl1_jYfxbyWdbuT'],
    clases:['Cómo dar clases particulares','Selección de varios canales','PLA-5Ckww4vfla9uI6FJyIJZIAkmDZfL9V'],
    leer:['Cómo enseñar a leer y escribir','El Mundo del Aprendizaje','PLBcJKRSmg-BVhKhFT94ChfZlCVGJxwC_f'],
    velas:['Hacer velas artesanales','Velas punto luz','PLtkMuyeXFQHnl9vuaV-hNhvqlD7gTr3kh'],
    jabon:['Jabones para principiantes','BioArmonía Corporal','PLyZHQ7Ytr245KDfQFnLy59YA9KuDjha_7'],
    jabon2:['Vender y empacar jabones artesanales','Sanae Jabones Artesanales','PLfViPwgBcwV_Y0q4uLjbaaB_7CYCrqTVa'],
    subl:['Sublimación: camisetas y tazas','El Show del Marketing','PLnyITkUa7GOWkz60Kl0qjPZhUmX3He_hc'],
    costura:['Curso de costura para principiantes','Nocturno Design Blog','PLOgqpkJD0oqmwhUAcxSf_1_R5nmn05jwx'],
    celu:['Reparación de celulares para principiantes','jhontool','PLuVtb1x6PL2XNXMtN2unGNOQsv4KQMWuJ'],

    gpt:['ChatGPT para principiantes','Alan Daitch','PL49RS_LkwT5nnQDLNwRnFUeYtgGB4QeBf'],
    gpt2:['ChatGPT paso a paso y buenos prompts','Academia IA Lab','PLZ42vTEGcixCWxSelgMGPrwEiDdJe-7E_'],
    iafoto:['Fotografía de producto con IA','Planeta Logo','PLDW8qAtfiF6bYd22b6zYzJiAs5DDClFvS'],
    iavideo:['Crear videos con IA','SALVAJE','PLlEQCLgK9m154R5TfJbDipv-aOyBFxBUz'],
    iavideo2:['Videos con IA: herramientas recientes','Truzz Blogg','PLotb0k9gMw_VO6aBpLNoEZPRkqZR-OP4i'],
    capcut:['Editar videos con CapCut','Oscar Auza','PLWNbhnwDac0w91RcDElJ7NuBtUysDo8oP'],
    canva:['Canva para negocios','Susan Gorbina','PL9ymMP-4saTIqxr7-vdD46BEPKkIScpQJ'],
    canva2:['Academia Canva (canal oficial)','Canva Latinoamérica','PL5uG6sSJDC2-d0LbS_nKzgzVMQNR93OvF'],
    iaweb:['Páginas web con IA','SALVAJE','PLlEQCLgK9m17EENIGu44ZoXZZbhin8lUc'],
    iaweb2:['Tu página y tu app con IA, desde cero','aviladev','PLHp8a_6iVOjw'],
    ebook:['Vender ebooks y productos digitales','Fer Guerrero','PLTlPwgkG62Cs'],
    pdf:['Crear cuentos y PDF con IA','IA Fácil con Mayrasak','PLNHZjW5VpYmI5J72jtwNykWLVsxsqSwpO'],
    kdp:['Publicar libros sencillos en Amazon','Triunfa con Amanfi','PL8IK6av3RmWjP9WD3oMH-A5HFfbeVwhNH'],
    cv:['Currículum y búsqueda de trabajo con IA','Selección de varios canales','PLiyL5kLKHfD0bzDVTurDwDcjkszDSiVbe'],
    bot:['Chatbot de WhatsApp con IA','Leifer Mendez','PL_WGMLcL4jzWPhdhcUyhbFU6bC0oJd2BR'],
    n8n:['Automatizar tareas sin programar','Alan Daitch','PL49RS_LkwT5kioPGs6z0PEw1wPDrkRCeJ'],

    finanzas:['Curso de finanzas personales','Andrés Garza','PLzXDDx4I_2-BgVPK7fhK3xxb1e9UqcCRU'],
    deudas:['Salir de deudas','Tatiana Arias','PL1-dDDdjBpjRsYodSYc0IWw9j03DfaDeS'],
    fe:['Integridad y sabiduría en las finanzas','Ministerios Integridad & Sabiduría','PLMvvgc4F6CvWxoFdFr6WcnkUlMWBz-JGd'],
    cetes:['Invertir en CETES','Eduardo Rosas','PLDRdn068QenhIZhvXqZuXIJRNVPfu3H2F'],
    cdt:['Guía de CDT en Colombia','Deivy Mayorquín','PLHlL61Tn9d5h3U230xrW_60S1aS3APLd0'],
    plazo:['Depósitos a plazo fijo en Perú','Alvaro Finanzas e Inversiones','PLyPdyR2UTXWq1HvI75pEpDUVdE4eJV8Vp'],
    bolsaar:['Invertir en Argentina desde cero','Inverarg','PLzvaMM4gE92GkngXEpWat-ZtBdNdOAX1c'],
    pizarra:['Conceptos de inversión explicados en pizarra','Invertir desde Cero','PL4cXrSqROZA5nL7Co8KxeL12UoqmdKhTu'],
    etf:['Acciones y ETF desde cero','Juan David V','PLnUUWNWEKU45G82YXN4YKFseUmxHb6ToZ'],
    fondos:['Fondos indexados para principiantes','Ismael Fernandez','PLzUYScenjM1zCS-q51IyGpgE-edWog3Lb']
  };

  // aba "Videos"
  C.DINERO_CON = [
    ['🍰','Dinero con comida y postres',['vaso','vaso2','comida','pan','costos']],
    ['📸','Dinero comprando y revendiendo',['market','revender','muebles','foto','ropa']],
    ['🤖','Dinero con inteligencia artificial',['gpt','gpt2','iavideo','iafoto','iaweb','ebook']],
    ['🕯️','Dinero con manualidades',['velas','jabon','jabon2','subl','costura','desayuno']],
    ['✂️','Dinero con un oficio',['unas','unas2','barber','celu','limpieza','clases']],
    ['📱','Dinero con redes y ventas en línea',['whats','redes','canva','capcut']],
    ['🧭','Ordena tu dinero',['finanzas','deudas','fe']]
  ];

  // playlists que aparecem primeiro dentro de cada ideia
  var LISTAS = {vaso:['vaso','vaso2','costos'], market:['market','revender','foto','muebles'], comida:['comida','pan','costos'], desayuno:['desayuno'],
    ropa:['ropa','foto'], limpieza:['limpieza'], unas:['unas','unas2'], redes:['redes','whats','foto'], clases:['clases','leer']};
  C.IDEAS.forEach(function(i){ i.listas = LISTAS[i.id] || []; });

  // ----- IDEIAS COM IA (mesmo formato de IDEAS + "prompt") -----
  var IA = [
    {id:'iadiseno', e:'🎨', t:'Menús, volantes y publicaciones', s:'Diseños para negocios de tu barrio, con Canva e IA', cap:0, tie:1, listas:['canva','canva2','gpt'],
      por:'La fonda, la estética y el taller necesitan un menú legible, una lista de precios o una promoción cada semana. Con plantillas y ayuda de la IA para los textos, puedes entregarlo el mismo día.',
      mat:['Celular o computadora','Cuenta gratuita de Canva','Un asistente de IA gratuito'],
      pasos:['Aprende lo básico de Canva con la primera lista de videos.','Elige un tipo de negocio, por ejemplo comida.','Rehaz el menú de un lugar conocido como muestra.','Enséñaselo al dueño: el suyo y el tuyo, lado a lado.','Ofrece un paquete: menú + 4 publicaciones.','Revisa con el cliente cada precio y teléfono antes de entregar.','Propón un paquete mensual.'],
      prompt:'Escribe 5 textos cortos para promocionar [negocio] en [ciudad]. Público: familias. Tono cercano, sin exagerar. Cada texto: una frase inicial, la oferta y cómo pedir por WhatsApp. No inventes precios ni datos: usa solo estos: [datos].',
      trucos:['Letra grande y pocos colores: se lee desde el celular.','Pide el logo y las fotos reales del negocio.'],
      msg:'¡Hola! Diseño menús y publicaciones para negocios del barrio. Hice una muestra con el suyo para que vea cómo quedaría. ¿Se la envío sin compromiso?',
      ojo:'No uses logos ni personajes de marcas famosas. Revisa la ortografía: la IA y las plantillas también se equivocan.',
      calc:['Costo por cliente (datos, pasaje)','Precio del paquete','Clientes por semana'], videos:[]},
    {id:'iafotos', e:'🖼️', t:'Fotos de producto mejoradas', s:'De una foto de celular a un catálogo limpio', cap:0, tie:1, listas:['iafoto','foto','canva'],
      por:'Quien vende por WhatsApp o Marketplace suele tener buenas cosas y malas fotos. La IA quita el fondo, mejora la luz y pone el producto en un ambiente bonito.',
      mat:['Celular','Una herramienta de edición con IA','Luz de ventana'],
      pasos:['Practica con 5 objetos de tu casa.','Toma la foto original con buena luz: la IA no arregla todo.','Cambia solo el fondo y la luz, nunca el producto.','Prepara 3 ejemplos de antes y después.','Escribe a vendedores que ya publican seguido.','Ofrece 10 fotos con entrega en 24 horas.','Pide permiso para mostrar el resultado.'],
      prompt:'Mejora esta foto de producto. Mantén el producto idéntico: misma forma, color, textura y etiqueta. Cambia solo el fondo por una mesa de madera clara con luz natural suave. Sin texto y sin objetos nuevos que confundan al comprador.',
      trucos:['Compara siempre con la foto original antes de entregar.','Deja también una foto real sin editar.'],
      msg:'¡Hola! Vi sus productos y me gustaron. Preparo fotos con fondo limpio para catálogo, sin cambiar el producto. ¿Me permite hacerle una de muestra gratis?',
      ojo:'La foto debe mostrar el producto real. Cambiar color, tamaño o esconder defectos es engañar al comprador y trae devoluciones.',
      calc:['Costo por paquete','Precio por paquete','Paquetes por semana'], videos:[]},
    {id:'iavideos', e:'🎬', t:'Videos cortos para negocios', s:'Reels y TikTok con guion y subtítulos', cap:0, tie:2, listas:['capcut','iavideo','iavideo2'],
      por:'Los negocios saben que deben publicar videos, pero no tienen tiempo. La IA ayuda con el guion y los subtítulos. Tú grabas, eliges lo mejor y entregas.',
      mat:['Celular','CapCut u otro editor','Un asistente de IA para guiones'],
      pasos:['Aprende a cortar y poner subtítulos.','Haz 3 videos de muestra para un solo tipo de negocio.','Pide a la IA varias ideas y elige las que suenen reales.','Graba en el local: manos trabajando, producto y cliente contento, con permiso.','Entrega videos de 15 a 30 segundos.','Ofrece un paquete de 4 al mes.','Revisa cuáles funcionaron y repite ese formato.'],
      prompt:'Dame 5 ideas de video de 20 segundos para [negocio]. Para cada una: qué se ve en los primeros 2 segundos, 3 escenas fáciles de grabar con celular y el texto en pantalla. Lenguaje sencillo de [país].',
      trucos:['Lo real vende más que lo perfecto: usa tomas del local.','Graba varios videos en una sola visita.'],
      msg:'¡Hola! Hago videos cortos para negocios como el suyo. En una visita grabo material para 4 videos. ¿Le muestro un ejemplo?',
      ojo:'No clones voces ni caras de otras personas. Si un video usa imágenes creadas con IA, dilo cuando la plataforma lo pida. Revisa los derechos de la música.',
      calc:['Costo por paquete','Precio por paquete','Paquetes por semana'], videos:[]},
    {id:'iacv', e:'📄', t:'Currículums y perfiles de trabajo', s:'Ayuda a otros a presentarse mejor', cap:0, tie:1, listas:['cv','gpt','canva'],
      por:'Mucha gente trabajadora no sabe cómo escribir su experiencia. Tú haces las preguntas, la IA ayuda a redactar y Canva le da un formato claro.',
      mat:['Celular o computadora','Plantilla sencilla','Una lista de preguntas'],
      pasos:['Haz primero tu propio currículum.','Prepara 10 preguntas sobre experiencia, estudios y logros.','Ayuda gratis a 2 conocidos y pide su opinión.','Redacta con la IA usando solo lo que la persona te contó.','Lee todo con el cliente y corrige.','Entrega en PDF y en archivo editable.','Ofrece adaptar el texto a cada vacante.'],
      prompt:'Con estos datos reales, redacta un currículum de una página en español sencillo: [datos]. No inventes experiencia, fechas ni títulos. Si falta algo importante, hazme preguntas antes de escribir.',
      trucos:['Una página basta en la mayoría de los casos.','Suma una práctica de entrevista de 15 minutos.'],
      msg:'¡Hola! Ayudo a preparar currículums claros y listos para enviar. Te hago unas preguntas por WhatsApp y te lo entrego en PDF. ¿Te interesa?',
      ojo:'Nunca inventes títulos ni experiencia. No subas a la IA documentos de identidad, dirección o datos bancarios de tus clientes.',
      calc:['Costo por cliente','Precio por currículum','Clientes por semana'], videos:[]},
    {id:'iainvita', e:'💌', t:'Invitaciones digitales', s:'Quince años, bautizos, bodas y baby shower', cap:0, tie:1, listas:['canva','canva2','capcut'],
      por:'En nuestras familias siempre hay una fiesta cerca. Una invitación bonita que se envía por WhatsApp evita imprimir, y cada invitado es un posible cliente.',
      mat:['Canva u otro editor','Un asistente de IA para textos','3 modelos de muestra'],
      pasos:['Diseña 3 muestras: quince años, bautizo y cumpleaños infantil.','Prepara un formulario con nombre, fecha, hora y lugar.','Pide a la IA 3 versiones del texto.','Agrega un enlace al mapa del lugar.','Envía una prueba y pide que confirmen cada dato.','Entrega en imagen y en video corto.','Pide que te recomienden en el grupo de la familia.'],
      prompt:'Escribe 3 textos breves para una invitación de [evento] de [nombre]. Uno elegante, uno alegre y uno con un tono de gratitud a Dios. Máximo 40 palabras cada uno. Deja espacio para fecha, hora y lugar.',
      trucos:['Ofrece también la tarjeta de agradecimiento.','Incluye un número limitado de cambios en el precio.'],
      msg:'¡Hola! 💌 Hago invitaciones digitales para enviar por WhatsApp, con mapa y los datos de tu evento. ¿Para qué fecha la necesitas? Te enseño modelos.',
      ojo:'No uses personajes de películas o caricaturas sin permiso. Una fecha equivocada arruina el evento: confirma todo por escrito.',
      calc:['Costo por invitación','Precio por invitación','Invitaciones por semana'], videos:[]},
    {id:'iacuentos', e:'📚', t:'Cuentos y guías digitales', s:'Lo creas una vez y lo puedes vender varias', cap:0, tie:2, listas:['pdf','ebook','kdp'],
      por:'Un cuento con el nombre del niño, un recetario familiar o una guía de algo que dominas. La IA acelera el borrador, pero el valor lo pones tú con tu experiencia y tu revisión.',
      mat:['Un tema que conozcas de verdad','Asistente de IA','Editor para armar el PDF'],
      pasos:['Elige un problema concreto y un lector concreto.','Pregunta a 5 personas si pagarían por eso.','Pide a la IA un índice y corrígelo con tu experiencia.','Escribe y revisa cada página. Quita lo que suene vacío.','Arma el PDF con letra grande.','Véndelo primero a 5 conocidos y mejora con sus comentarios.','Después súbelo a una plataforma de venta.'],
      prompt:'Ayúdame a planear un cuento infantil de 8 páginas para [nombre], de [edad] años, a quien le gusta [tema]. Valor que enseña: [valor]. Dame primero la idea de cada página en una frase y espera mi aprobación antes de escribir.',
      trucos:['El cuento personalizado es más fácil de vender que un libro general.','Empieza corto: 10 páginas útiles valen más que 80 de relleno.'],
      msg:'¡Hola! Preparo cuentos personalizados: tu hijo o hija es el personaje principal. Lo recibes en PDF, listo para leer o imprimir. ¿Te enseño un ejemplo?',
      ojo:'Tardan en venderse y muchos no venden nada: valida antes de escribir. No copies textos ajenos. En salud, leyes o dinero, no publiques consejos sin verificar.',
      calc:['Costo por venta (comisión)','Precio de venta','Ventas por semana'], videos:[]},
    {id:'iaweb', e:'🌐', t:'Páginas sencillas para negocios', s:'Una página con servicios, mapa y WhatsApp', cap:1, tie:2, listas:['iaweb','iaweb2'],
      por:'Muchos negocios solo necesitan una página clara: qué hacen, dónde están y un botón de WhatsApp. Las herramientas con IA permiten hacerla sin ser programador.',
      mat:['Computadora de preferencia','Un creador de páginas con IA','Textos y fotos del cliente'],
      pasos:['Haz tu propia página como práctica.','Crea una muestra para un negocio real cercano.','Pruébala en varios celulares.','Preséntala en persona, en 5 minutos.','Explica por separado tu trabajo y los costos anuales de dominio y hospedaje.','Registra el dominio a nombre del cliente.','Ofrece mantenimiento mensual opcional.'],
      prompt:'Crea el texto de una página para [negocio] en [ciudad]. Secciones: qué hacemos, 3 servicios, horario, ubicación y botón de WhatsApp. Frases cortas. Usa solo estos datos y marca con [FALTA] lo que no sepas: [datos].',
      trucos:['Empieza por oficios: plomería, electricidad, belleza.','Una página rápida y clara es mejor que una llena de efectos.'],
      msg:'Hola, vi que su negocio todavía no tiene página. Hice una muestra con sus servicios y un botón de WhatsApp. ¿Se la puedo enseñar esta semana?',
      ojo:'No prometas el primer lugar en Google. No pidas datos de tarjetas en páginas hechas por ti: usa plataformas de pago conocidas.',
      calc:['Costo por página','Precio por página','Páginas por semana'], videos:[]},
    {id:'iabot', e:'💬', t:'Respuestas automáticas de WhatsApp', s:'Para negocios que reciben muchas preguntas', cap:1, tie:3, listas:['bot','n8n','whats'],
      por:'“¿Precio?”, “¿dónde están?”, “¿a qué hora abren?”. Puedes empezar configurando las respuestas rápidas de WhatsApp Business y, con el tiempo, aprender a armar asistentes con IA.',
      mat:['Computadora','WhatsApp Business','Paciencia: es la idea más técnica'],
      pasos:['Domina primero WhatsApp Business: catálogo, etiquetas y respuestas rápidas.','Ofrece esa configuración básica a un negocio conocido.','Anota las 20 preguntas que más recibe.','Aprende automatización con las listas de videos.','Arma un asistente de prueba con esas preguntas.','Incluye siempre la opción de hablar con una persona.','Cobra la instalación y un mantenimiento mensual.'],
      prompt:'Eres quien atiende el WhatsApp de [negocio]. Con esta información: [datos], redacta respuestas de máximo 3 líneas para estas preguntas: [lista]. Si la respuesta no está en los datos, di que una persona responderá pronto.',
      trucos:['La configuración básica ya resuelve mucho y se aprende en una tarde.','Muestra al dueño el tiempo que ahorra.'],
      msg:'Hola, ayudo a negocios a ordenar su WhatsApp: catálogo, horario y respuestas rápidas para las preguntas de siempre. ¿Le enseño cómo quedaría el suyo?',
      ojo:'Las conexiones no oficiales pueden causar el bloqueo del número: usa la API oficial para clientes. Protege los datos de quienes escriben.',
      calc:['Costo por cliente','Precio por instalación','Clientes por semana'], videos:[]}
  ];
  IA.forEach(function(i){ i.ia = true; i.hab = []; i.casa = true; C.IDEAS.push(i); });

  // ----- INVESTIR: texto por país (o resto usa o texto geral) -----
  C.INVERTIR = {
    pasos:['Tengo guardado al menos un mes de gastos en mi granero','No tengo deudas con intereses altos','Es dinero que no voy a necesitar pronto','Entiendo en qué invierto y puedo explicarlo','Comprobé que la institución está autorizada'],
    seguro:{
      MX:['CETES y ahorro','Los CETES son préstamos al gobierno mexicano y se compran en cetesdirecto.com.','cetes'],
      CO:['CDT','Entregas tu dinero a un banco por un plazo y conoces la tasa desde el inicio. Pregunta si tiene seguro Fogafín.','cdt'],
      PE:['Depósito a plazo fijo','Dejas tu dinero por un plazo y conoces la tasa desde el inicio. Pregunta si lo cubre el Fondo de Seguro de Depósitos.','plazo']
    },
    general:['Depósitos y bonos del gobierno','Suelen ser el primer paso de quien busca menos riesgo. Compara plazo, tasa, comisiones y si existe un seguro de depósitos.'],
    regulador:{MX:'CONDUSEF (registro SIPRES)', CO:'Superintendencia Financiera de Colombia', PE:'SBS', AR:'CNV y Banco Central', CL:'CMF', ES:'CNMV y Banco de España', US:'SEC y FINRA'},
    crecer:['pizarra','etf','fondos']
  };
})(window.CONTENIDO);
