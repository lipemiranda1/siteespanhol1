/* ORACIÓN y PAZ: contenido + telas. Cada um abre só para quem comprou (ver Almacen.accesos).
   Versículos: Reina-Valera 1909 (domínio público), com a grafia atualizada. */
(function(){
  var ORACION = {
    // Os 4 momentos seguem a oração de Salomão em 1 Reyes 3:6-9
    dias:[
      {t:'Entra y cierra la puerta', v:["Mas tú, cuando oras, entra en tu cámara, y cerrada tu puerta, ora a tu Padre que está en secreto; y tu Padre que ve en secreto, te recompensará en público.","Mateo 6:6"],
       l:'Salomón gobernaba un reino, y aun así apartó un momento para hablar con Dios a solas. No hace falta un lugar especial: basta un rincón, el teléfono en silencio y tres minutos tuyos.',
       g:['Respira hondo tres veces. Dile a Dios: “Aquí estoy”.','Cuéntale cómo llegas hoy, sin palabras bonitas.','Pídele que te enseñe a hablar con Él como se habla con un padre.','Quédate un momento en silencio. No tienes que sentir nada especial.'],
       h:'Elige la hora y el lugar donde vas a orar esta semana. Pon una alarma con el nombre “Mi puente”.'},
      {t:'Empieza por dar gracias', v:["Bendice, alma mía a Jehová, y no olvides ninguno de sus beneficios.","Salmo 103:2"],
       l:'Antes de pedir, Salomón recordó lo que Dios ya había hecho con su padre David. Agradecer no niega el problema: te recuerda que no empiezas de cero.',
       g:['Nombra tres cosas de hoy por las que puedes dar gracias.','Recuerda una vez que pensaste que no salías, y saliste.','Agradece por una persona que te ayudó en ese momento.','Repite despacio: “No olvido lo que has hecho por mí”.'],
       h:'Escríbele a esa persona que te ayudó. Dos líneas de gracias bastan.'},
      {t:'Reconoce lo que no sabes', v:["Ahora pues, Jehová Dios mío, tú has puesto a mí tu siervo por rey en lugar de David mi padre: y yo soy mozo pequeño, que no sé cómo entrar ni salir.","1 Reyes 3:7"],
       l:'El hombre más sabio de su tiempo empezó diciendo: “no sé”. Con el dinero cuesta mucho admitirlo. Decirlo delante de Dios quita el peso de aparentar.',
       g:['Piensa en una decisión de dinero que te tiene en duda.','Dile a Dios exactamente qué parte no entiendes.','Suelta la vergüenza: “No lo sé todo, y tú no me rechazas por eso”.','Pregúntale: “¿A quién puedo pedir consejo?”. Escucha qué nombre viene.'],
       h:'Haz esa pregunta que has evitado: al banco, a tu pareja o a alguien que sepa del tema.'},
      {t:'Pide sabiduría primero', v:["Da pues a tu siervo corazón dócil para juzgar a tu pueblo, para discernir entre lo bueno y lo malo: porque ¿quién podrá gobernar este tu pueblo tan grande?","1 Reyes 3:9"],
       l:'Salomón pudo pedir riquezas. Pidió un corazón que supiera distinguir. Pedir dinero no está mal, pero la sabiduría te ayuda a cuidarlo cuando llega.',
       g:['Dile a Dios lo que necesitas, con cifra y fecha si la tiene.','Ahora pide sabiduría para manejarlo cuando llegue.','Pregunta: “¿Qué debo dejar de hacer con mi dinero?”.','Pregunta: “¿Qué debo empezar a hacer?”. Anota lo que venga a tu mente.'],
       h:'Escribe en tu diario una petición que empiece con: “Dame sabiduría para…”.'},
      {t:'Pon tus cuentas sobre la mesa', v:["Por nada estéis afanosos; sino sean notorias vuestras peticiones delante de Dios en toda oración y ruego, con hacimiento de gracias.","Filipenses 4:6"],
       l:'“Toda oración” incluye la renta, la tarjeta y el préstamo del que no hablas. Lo que se nombra pierde fuerza para asustarte.',
       g:['Ten a la vista tus cuentas o tu lista de deudas.','Nómbralas una por una delante de Dios, sin saltarte ninguna.','Después de cada una di: “Esto también lo traigo ante ti”.','Termina agradeciendo por la que ya pudiste pagar.'],
       h:'Elige una sola cuenta y decide su próximo paso: cuánto, cuándo y a quién.'},
      {t:'Escucha y espera', v:["Oh Jehová, de mañana oirás mi voz; de mañana me presentaré a ti, y esperaré.","Salmo 5:3"],
       l:'Orar también es callar. Esperar no es quedarse sin hacer nada: es no decidir con prisa ni con miedo.',
       g:['Lee el versículo dos veces, muy despacio.','Quédate en silencio un minuto. Si te distraes, vuelve a tu respiración.','Pregunta: “¿Qué decisión estoy apurando?”.','Entrégale el plazo: “Muéstrame el momento”.'],
       h:'Deja reposar 24 horas esa compra o decisión que ibas a tomar hoy.'},
      {t:'Levántate y cruza', v:["Encomienda a Jehová tus obras, y tus pensamientos serán afirmados.","Proverbios 16:3"],
       l:'Un puente es para cruzarlo. Salomón se levantó de su oración y volvió a gobernar. Tu oración continúa en lo que haces después del amén.',
       g:['Repasa tu semana: ¿qué cambió en ti al orar?','Pon delante de Dios el trabajo de mañana.','Pide valor para dar un paso concreto.','Agradece desde ahora, sin conocer todavía el resultado.'],
       h:'Da hoy un paso hacia una de tus peticiones. Uno pequeño y real.'}
    ],
    momentos:[
      {id:'dia', e:'🌅', t:'Al empezar el día', v:["Este es el día que hizo Jehová: nos gozaremos y alegraremos en él.","Salmo 118:24"], o:'Señor, gracias por despertarme. Antes de mirar el teléfono y los pendientes, te miro a ti. Ordena mis horas, cuida mis palabras y ayúdame a trabajar con ánimo. Que hoy sea justo con todos y agradecido por lo pequeño.', h:'Escribe la única tarea que hoy no puede faltar.'},
      {id:'cobro', e:'💵', t:'Cuando recibes tu pago', v:["Antes acuérdate de Jehová tu Dios: porque él te da el poder para hacer las riquezas, a fin de confirmar su pacto que juró a tus padres, como en este día.","Deuteronomio 8:18"], o:'Padre, gracias por este dinero y por la fuerza para ganarlo. No quiero gastarlo antes de pensarlo. Ayúdame a separar primero lo necesario, a guardar una parte y a compartir con alegría. Que yo gobierne el dinero, y no el dinero a mí.', h:'Antes de gastar, separa algo para tu granero, aunque sea poco.'},
      {id:'deuda', e:'🔗', t:'Cuando pesa una deuda', v:["No debáis a nadie nada, sino amaros unos a otros; porque el que ama al prójimo, cumplió la ley.","Romanos 13:8"], o:'Señor, me pesa lo que debo. Perdóname si compré por ansiedad o por aparentar. Quítame la vergüenza que me hace esconderme y dame constancia para pagar poco a poco. Abre puertas de trabajo honesto y ponme palabras claras para hablar con quien le debo.', h:'Llama o escribe a quien le debes y propón una cuota que puedas cumplir.'},
      {id:'trabajo', e:'🧰', t:'Cuando buscas trabajo', v:["Mira que te mando que te esfuerces y seas valiente: no temas ni desmayes, porque Jehová tu Dios será contigo en donde quiera que fueres.","Josué 1:9"], o:'Dios mío, estoy buscando y me canso de esperar. Recuérdame lo que valgo cuando no me respondan. Muéstrame dónde ofrecer lo que sé hacer y pon en mi camino a personas justas. Dame ánimo para tocar una puerta más.', h:'Cuéntale hoy a tres personas exactamente qué trabajo buscas.'},
      {id:'negocio', e:'🛒', t:'Antes de vender o emprender', v:["Y sea la luz de Jehová nuestro Dios sobre nosotros: y ordena en nosotros la obra de nuestras manos, la obra de nuestras manos confirma.","Salmo 90:17"], o:'Señor, pongo delante de ti lo que hacen mis manos. Líbrame de prometer lo que no puedo cumplir. Dame trato amable, cuentas claras y clientes satisfechos. Si hoy vendo, gracias; si hoy no vendo, enséñame qué mejorar.', h:'Escribe tu precio, tu costo y tu ganancia antes de ofrecer.'},
      {id:'decision', e:'🧭', t:'Antes de una decisión', v:["Y si alguno de vosotros tiene falta de sabiduría, demándela a Dios, el cual da a todos abundantemente, y no zahiere; y le será dada.","Santiago 1:5"], o:'Padre, tengo delante más de un camino. Quítame la prisa y el miedo a quedar mal. Muéstrame lo que no estoy viendo y acércame a quien pueda aconsejarme con la verdad. Dame paz para decir sí, y firmeza para decir no.', h:'Escribe lo mejor y lo peor que puede pasar con cada opción.'},
      {id:'familia', e:'🏠', t:'Por tu casa y tu familia', v:["Si Jehová no edificare la casa, en vano trabajan los que la edifican: si Jehová no guardare la ciudad, en vano vela la guarda.","Salmo 127:1"], o:'Señor, entra en esta casa. Donde hay gritos, pon calma; donde hay silencio, pon palabras buenas. Ayúdanos a hablar del dinero sin herirnos y a tirar todos hacia el mismo lado. Que mis hijos y los míos encuentren aquí un lugar seguro.', h:'Hoy, en la mesa, pregunta a cada uno cómo está. Escucha sin corregir.'},
      {id:'espera', e:'⏳', t:'Cuando la respuesta tarda', v:["Encomienda a Jehová tu camino, y espera en él; y él hará.","Salmo 37:5"], o:'Dios, he orado por esto muchas veces y sigo esperando. No voy a fingir que no me duele. Sostén mi fe hoy, solo por hoy. Si la respuesta es otra, ayúdame a verla; si es que espere, camina conmigo mientras tanto.', h:'Lee en tu diario una petición que ya fue respondida.'},
      {id:'gracias', e:'🌾', t:'Cuando algo salió bien', v:["Busqué a Jehová, y él me oyó, y me libró de todos mis temores.","Salmo 34:4"], o:'Gracias, Señor. No quiero pasar de largo como si fuera casualidad. Tú viste el esfuerzo que nadie vio. Que esta alegría me haga más generoso y más humilde. Ayúdame a recordarla cuando vuelva un día difícil.', h:'Anota este momento en tu diario y cuéntaselo a alguien.'},
      {id:'noche', e:'🌙', t:'Antes de dormir', v:["En paz me acostaré, y asimismo dormiré; porque solo tú, Jehová, me harás estar confiado.","Salmo 4:8"], o:'Padre, termino este día y te lo entrego como quedó. Perdona lo que hice mal y cuida lo que no alcancé a hacer. Guarda a los míos esta noche. Mañana habrá trabajo; ahora me toca descansar.', h:'Deja el teléfono lejos de la cama esta noche.'}
    ]
  };

  var PAZ = {
    niveles:['😣','😟','😐','🙂','😌'],
    palabras:['Muy inquieto','Inquieto','Más o menos','Tranquilo','En paz'],
    pesos:[
      {id:'manana', e:'🌫️', t:'Me preocupa el mañana', v:["Así que, no os congojéis por el día de mañana; que el día de mañana traerá su fatiga: basta al día su afán.","Mateo 6:34"], l:'La preocupación te hace vivir muchas veces algo que quizá no ocurra. Planear es distinto: planear termina en un paso, y preocuparse da vueltas.', o:'Señor, mi mente ya está en mañana. Tráeme de vuelta a hoy. Dame lo necesario para este día y confianza para el siguiente.', h:'Escribe lo que temes y, al lado, una sola cosa que puedes hacer hoy.'},
      {id:'dinero', e:'💸', t:'No me alcanza el dinero', v:["Mirad las aves del cielo, que no siembran, ni siegan, ni allegan en alfolíes; y vuestro Padre celestial las alimenta. ¿No sois vosotros mucho mejores que ellas?","Mateo 6:26"], l:'Vales más que tu saldo. Jesús habló de las aves, que buscan su alimento cada día sin cargar con el año entero.', o:'Padre, tú sabes lo que falta en esta casa. Provee lo de hoy y muéstrame qué puedo ajustar. Que la falta de dinero no me robe el cariño ni la fe.', h:'Ordena tus pagos: primero comida, techo, servicios y transporte. Lo demás espera turno.'},
      {id:'miedo', e:'😰', t:'Tengo miedo', v:["No temas, que yo soy contigo; no desmayes, que yo soy tu Dios que te esfuerzo: siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia.","Isaías 41:10"], l:'Sentir miedo no significa que te falte fe. El salmista no escribió “nunca temo”, sino “en el día que temo, yo en ti confío” (Salmo 56:3).', o:'Dios, tengo miedo y te lo digo tal cual. Toma mi mano. Recuérdame que no estoy solo en esto.', h:'Nombra cinco cosas que ves, cuatro que puedes tocar y tres que escuchas.'},
      {id:'enojo', e:'🔥', t:'Estoy enojado', v:["Airaos, y no pequéis; no se ponga el sol sobre vuestro enojo.","Efesios 4:26"], l:'El enojo avisa que algo te importa. El problema es dejar que él escriba el mensaje o tome la decisión.', o:'Señor, estoy enojado. Frena mi lengua hasta que pueda hablar sin herir. Muéstrame qué hay debajo de este enojo y dame justicia sin venganza.', h:'Escribe lo que quieres decir y no lo envíes hasta mañana.'},
      {id:'tristeza', e:'🌧️', t:'Me siento triste', v:["Él sana a los quebrantados de corazón, y liga sus heridas.","Salmo 147:3"], l:'La tristeza no se cura con prisa. Dios no te pide que sonrías: se acerca a quien tiene el corazón roto.', o:'Señor, hoy me cuesta. Recibe mis lágrimas como oración. Acompáñame en esta hora y pon cerca a alguien que sepa escuchar.', h:'Escríbele a una persona de confianza: “Hoy no estoy bien, ¿podemos hablar?”.'},
      {id:'culpa', e:'🪨', t:'Me pesa la culpa', v:["Es por la misericordia de Jehová que no somos consumidos, porque nunca decayeron sus misericordias. Nuevas son cada mañana; grande es tu fidelidad.","Lamentaciones 3:22-23"], l:'La culpa sirve cuando te lleva a reparar. Cuando solo te castiga, ya no ayuda a nadie. Cada mañana hay misericordia nueva.', o:'Padre, reconozco lo que hice y lo que dejé de hacer. Perdóname. Ayúdame a reparar lo que se pueda y a dejar de castigarme por lo que no.', h:'Si puedes reparar algo, da hoy el primer paso: una disculpa, un pago, una llamada.'},
      {id:'cansancio', e:'🪫', t:'Estoy agotado', v:["Venid a mí todos los que estáis trabajados y cargados, que yo os haré descansar.","Mateo 11:28"], l:'Descansar no es flojera. Hasta el que más trabaja necesita parar para poder seguir.', o:'Jesús, estoy cansado por dentro y por fuera. Recibo tu descanso. Ayúdame a soltar lo que hoy no me toca cargar.', h:'Cancela o deja para mañana una cosa que no sea urgente.'},
      {id:'pelea', e:'💬', t:'Tuve un conflicto', v:["Si se puede hacer, cuanto está en vosotros, tened paz con todos los hombres.","Romanos 12:18"], l:'“Cuanto está en vosotros”: tu parte te toca a ti; la del otro, no. Puedes buscar la paz sin permitir que te maltraten.', o:'Señor, me duele lo que pasó. Muéstrame mi parte sin excusas y dame valor para dar el paso que me toca. Cuida el corazón de la otra persona, y también el mío.', h:'Prepara una frase que empiece con “Yo me sentí…”, en lugar de “Tú siempre…”.'},
      {id:'dormir', e:'🌙', t:'No puedo dormir', v:["Cuando te acostares, no tendrás temor; antes te acostarás, y tu sueño será suave.","Proverbios 3:24"], l:'De noche todo parece más grande. No tienes que resolver tu vida a esta hora. Mañana lo mirarás con luz.', o:'Padre, mi cuerpo está en la cama, pero mi mente sigue corriendo. Te dejo los pendientes hasta que amanezca. Tú velas; yo descanso.', h:'Anota lo que te da vueltas, apaga la pantalla y haz la respiración de calma.'}
    ],
    dias:[
      {t:'Haz una pausa', v:["Estad quietos, y conoced que yo soy Dios: ensalzado he de ser entre las gentes, ensalzado seré en la tierra.","Salmo 46:10"], l:'“Estad quietos” no es una orden de rendirte. Es permiso para dejar de pelear con todo al mismo tiempo.', h:'Haz tres pausas de un minuto hoy: al despertar, al mediodía y antes de dormir.'},
      {t:'Suelta lo que no controlas', v:["Echando toda vuestra solicitud en él, porque él tiene cuidado de vosotros.","1 Pedro 5:7"], l:'Hay cosas que dependen de ti y cosas que no. Mezclarlas agota. Separarlas descansa.', h:'Abre “Soltar” y anota tres cargas. Decide cuáles están en tus manos y cuáles no.', ir:'soltar', b:'Ir a Soltar'},
      {t:'Cuida lo que entra', v:["Tú le guardarás en completa paz, cuyo pensamiento en ti persevera; porque en ti se ha confiado.","Isaías 26:3"], l:'Tu mente trabaja con lo que le das. Demasiadas noticias, discusiones y comparaciones terminan quitándote el sueño.', h:'Hoy no abras redes durante la primera hora del día. Silencia un grupo o una cuenta que te altera.'},
      {t:'Haz las paces con tu dinero', v:["Jehová es mi pastor; nada me faltará.","Salmo 23:1"], l:'Gran parte de la inquietud viene de no saber. Mirar los números puede doler un momento; no mirarlos duele todo el mes.', h:'Escribe cuánto tienes, qué debes pagar esta semana y cuánto queda. Solo mirar, sin castigarte.'},
      {t:'Baja el tono en casa', v:["Y la paz de Dios gobierne en vuestros corazones, a la cual asimismo sois llamados en un cuerpo; y sed agradecidos.","Colosenses 3:15"], l:'La paz se nota en cómo pedimos las cosas. Una voz más baja cambia la conversación entera.', h:'Haz hoy una petición con “por favor” y un reconocimiento sincero a alguien de tu casa.'},
      {t:'Aprende a descansar', v:["Por demás os es el madrugar a levantaros, el veniros tarde a reposar, el comer pan de dolores: pues que a su amado dará Dios el sueño.","Salmo 127:2"], l:'Trabajar sin parar también puede ser miedo disfrazado de responsabilidad. Dormir es un acto de confianza.', h:'Ponle hora de cierre a tu día. Después de esa hora, nada de cuentas ni pendientes.'},
      {t:'Guarda tu paz', v:["Y la paz de Dios, que sobrepuja todo entendimiento, guardará vuestros corazones y vuestros entendimientos en Cristo Jesús.","Filipenses 4:7"], l:'La paz se cuida como se cuida un jardín: un poco cada día. Ya sabes qué te ayuda. Ahora hazlo costumbre.', h:'Elige una práctica de esta semana y decide a qué hora la harás cada día.'}
    ]
  };

  /* ---------- telas ---------- */
  window.MODULOS = {
    INFO:{
      oracion:{e:'🙏', t:'La Oración como Puente', s:'Oración guiada, 10 momentos y tu diario de respuestas', pago:'https://pay.hotmart.com/W98233512V',
        d:['Un camino de 7 días basado en la oración de Salomón','10 oraciones para el pago, las deudas, el trabajo y la familia','Un diario para anotar tus peticiones y ver cuáles fueron respondidas']},
      paz:{e:'🕊️', t:'La Paz de Dios', s:'Calma en un minuto, versículos según lo que sientes y un lugar para soltar', pago:'https://pay.hotmart.com/P98243066S',
        d:['Respiración guiada para los momentos de angustia','Versículo, oración y un paso según lo que te pesa','Un lugar para soltar tus cargas y un camino de 7 días']}
    },
    RUTAS:{oracion:'oracion', puente:'oracion', momentos:'oracion', momento:'oracion', pedidos:'oracion', paz:'paz', pesa:'paz', peso:'paz', soltar:'paz', sereno:'paz'},

    crear:function(x){                      // x = ferramentas do app.js
      var esc = x.esc, V = {}, ACC = {}, ENV = {}, reloj = null, form = null;
      function O(){ return x.E().orar; }
      function P(){ return x.E().paz; }
      function verso(v){ return '<p class="verso">“' + v[0] + '”</p><p class="suave">' + v[1] + '</p>'; }
      function tabs(l, act){ return '<div class="tabs' + (l.length > 3 ? ' t4' : '') + '">' + l.map(function(t){ return '<button data-a="ir" data-v="' + t[0] + '" aria-pressed="' + (t[0] === act) + '">' + t[1] + '</button>'; }).join('') + '</div>'; }
      function tO(a){ return tabs([['oracion','Mi puente'],['momentos','Momentos'],['pedidos','Diario']], a); }
      function tP(a){ return tabs([['paz','Calma'],['pesa','Me pesa'],['soltar','Soltar'],['sereno','7 días']], a); }
      function sig(dias, hechos){ for (var i = 0; i < dias.length; i++) if (!hechos[i]) return i; return -1; }
      function puntos(n){ return '<div class="dias siete" role="img" aria-label="' + n + ' de 7 días completados">' + [0,1,2,3,4,5,6].map(function(i){ return '<i' + (i < n ? ' class="si"' : '') + '></i>'; }).join('') + '</div>'; }
      function camino(dias, hechos, ruta){
        var s = sig(dias, hechos);
        return dias.map(function(d, i){ return '<button class="dia' + (hechos[i] ? ' si' : i === s ? ' ya' : '') + '" style="margin-top:0" data-a="ir" data-v="' + ruta + '/' + i + '"><span class="n">' + (hechos[i] ? '✓' : i + 1) + '</span><b>' + d.t + '</b></button>'; }).join('');
      }
      function filas(l, ruta){ return '<ul class="lista">' + l.map(function(m){ return '<li><button class="item" data-a="ir" data-v="' + ruta + '/' + m.id + '"><span class="ic">' + m.e + '</span><span class="tx"><b>' + m.t + '</b></span></button></li>'; }).join('') + '</ul>'; }
      function dia(f){ return x.fecha(f).toLocaleDateString('es', {day:'numeric', month:'short'}); }
      function fin(ruta, i, hecho){ return hecho ? '<p class="nota">Completaste este día. Puedes repetirlo cuando quieras.</p>' : '<button class="btn" data-a="modHecho" data-v="' + ruta + '/' + i + '">Terminé este día</button>'; }

      /* oración */
      V.oracion = function(){
        var h = O().dias, n = Object.keys(h).length, s = sig(ORACION.dias, h), ab = O().pedidos.filter(function(p){ return !p.r; }).length;
        return ['Oración', tO('oracion') + '<section class="hoy">' + puntos(n) + (s < 0 ? '<h2>Cruzaste el puente</h2><p>Puedes repetir cualquier día o elegir una oración para este momento.</p><button class="btn" data-a="ir" data-v="momentos">Elegir un momento</button>'
          : '<p class="suave">Día ' + (s + 1) + ' de 7</p><h2>' + ORACION.dias[s].t + '</h2><p>Una oración guiada en cuatro pasos. Toma unos 5 minutos.</p><button class="btn" data-a="ir" data-v="puente/' + s + '">Empezar a orar</button>') + '</section>' +
          '<section class="caja"><h2>Mi diario</h2><p class="suave">' + (O().pedidos.length ? ab + (ab === 1 ? ' petición abierta' : ' peticiones abiertas') + ' · ' + (O().pedidos.length - ab) + ' con respuesta' : 'Anota lo que le pides a Dios. Un día vas a leerlo con otros ojos.') + '</p><button class="btn sec" data-a="pedido">Anotar una petición</button></section>' +
          '<section class="caja"><h2>El camino de 7 días</h2>' + camino(ORACION.dias, h, 'puente') + '</section>', 'oracion', 'hoy'];
      };
      V.puente = function(a){
        var i = +a, d = ORACION.dias[i]; if (!d) return V.oracion();
        return ['Día ' + (i + 1) + ' de 7', '<h1>' + d.t + '</h1><section class="hoy">' + verso(d.v) + '</section><p>' + d.l + '</p><section class="caja"><h2>Oración guiada</h2><p class="suave">Ve paso a paso, sin prisa.</p><ol class="guia">' + d.g.map(function(g){ return '<li>' + g + '</li>'; }).join('') + '</ol></section>' +
          '<section class="caja"><h2>Después del amén</h2><p>' + d.h + '</p>' + (i === 3 ? '<button class="btn sec" data-a="pedido" data-v="Dame sabiduría para ">Escribir mi petición</button>' : '') + '</section>' + fin('puente', i, O().dias[i]), 'oracion', 'oracion'];
      };
      V.momentos = function(){ return ['Oración', tO('momentos') + '<p class="suave">¿Qué estás viviendo hoy?</p><section class="caja">' + filas(ORACION.momentos, 'momento') + '</section>', 'oracion', 'hoy']; };
      V.momento = function(a){
        var m = ORACION.momentos.find(function(y){ return y.id === a; }); if (!m) return V.momentos();
        return ['Oración', '<h1>' + m.e + ' ' + m.t + '</h1><section class="hoy">' + verso(m.v) + '</section><section class="caja"><h2>Oración</h2><p class="verso">' + m.o + ' Amén.</p></section><section class="caja"><h2>Un paso</h2><p>' + m.h + '</p></section><button class="btn sec" data-a="pedido">Anotar una petición</button>', 'oracion', 'momentos'];
      };
      V.pedidos = function(){
        var l = O().pedidos.slice().reverse(), ab = l.filter(function(p){ return !p.r; }), re = l.filter(function(p){ return p.r; });
        var fila = function(p){ return '<li class="nota-d"><p>' + esc(p.t) + '</p><p class="suave chico">' + dia(p.f) + (p.r ? ' · Respondida el ' + dia(p.r) : '') + '</p>' + (p.n ? '<p class="msg">' + esc(p.n) + '</p>' : '') + '<div class="fila">' + (p.r ? '<span></span>' : '<button class="link" data-a="respondida" data-v="' + p.id + '">Dios respondió</button>') + '<button class="link" data-a="modBorrar" data-v="pedidos/' + p.id + '">Borrar</button></div></li>'; };
        return ['Oración', tO('pedidos') + '<button class="btn" data-a="pedido">Anotar una petición</button>' + (l.length ? '' : '<section class="caja"><h2>Tu diario está en blanco</h2><p class="suave">Escribe la primera petición. Cuando tengas respuesta, vuelve y cuéntala.</p></section>') +
          (ab.length ? '<section class="caja"><h2>En espera</h2><ul class="lista">' + ab.map(fila).join('') + '</ul></section>' : '') + (re.length ? '<section class="caja"><h2>Con respuesta</h2><ul class="lista">' + re.map(fila).join('') + '</ul></section>' : '') +
          '<p class="suave chico">Solo tú ves tu diario al entrar con tu cuenta.</p>', 'oracion', 'hoy'];
      };
      function hojaTexto(t, et, f, v, pista){ x.hoja(t, '<form data-f="' + f + '"><label class="c">' + et + '<textarea class="in" name="t" rows="4" maxlength="500" placeholder="' + (pista || '') + '" autofocus>' + esc(v || '') + '</textarea></label><p class="err" role="alert"></p><button class="btn">Guardar</button></form>'); }
      ACC.pedido = function(v){ hojaTexto('Mi petición', '¿Qué quieres poner delante de Dios?', 'pedido', v); };
      ENV.pedido = function(f){ var t = f.t.value.trim(); x.exigir(t, 'Escribe tu petición.'); O().pedidos.push({id:x.id(), t:t, f:x.hoy()}); x.listo('Petición guardada'); };
      ACC.respondida = function(k){ form = k; hojaTexto('Dios respondió', '¿Qué pasó? (opcional)', 'respuesta'); };
      ENV.respuesta = function(f){ var p = O().pedidos.find(function(y){ return y.id === form; }); p.r = x.hoy(); p.n = f.t.value.trim(); x.listo('Guardado. Gracias a Dios.'); };

      /* paz */
      V.paz = function(){
        var a = P().animo, ks = Object.keys(a).sort().slice(-7), hoy = a[x.hoy()];
        return ['Paz', tP('paz') + '<section class="hoy calma"><h2>Respira un minuto</h2><div class="resp" id="resp"><span aria-live="polite">Listo</span></div><p class="suave">Inhala 4 segundos, sostén 2 y suelta en 6. Si te mareas, vuelve a respirar normal.</p><button class="btn" data-a="respirar">Empezar</button></section>' +
          '<section class="caja"><h2>¿Cómo está tu paz hoy?</h2><div class="animo" role="group" aria-label="Nivel de paz">' + PAZ.niveles.map(function(e, i){ return '<button data-a="animo" data-v="' + (i + 1) + '" aria-pressed="' + (hoy === i + 1) + '" aria-label="' + PAZ.palabras[i] + '">' + e + '</button>'; }).join('') + '</div>' +
          (hoy ? '<p class="suave">' + PAZ.palabras[hoy - 1] + '.' + (hoy < 3 ? ' Gracias por ser sincero.' : '') + '</p>' + (hoy < 3 ? '<button class="btn sec" data-a="ir" data-v="pesa">Ver qué me pesa</button>' : '') : '') +
          (ks.length > 1 ? '<div class="semana">' + ks.map(function(k){ return '<div><span>' + PAZ.niveles[a[k] - 1] + '</span><small>' + dia(k) + '</small></div>'; }).join('') + '</div>' : '') + '</section>' +
          '<section class="hoy">' + verso(["La paz os dejo, mi paz os doy: no como el mundo la da, yo os la doy. No se turbe vuestro corazón, ni tenga miedo.","Juan 14:27"]) + '</section><p class="suave chico">Esta app acompaña tu fe, pero no reemplaza la ayuda de un profesional. Si estás en peligro o piensas en hacerte daño, llama ahora al número de emergencias de tu país o busca a alguien de confianza.</p>', 'paz', 'hoy'];
      };
      ACC.animo = function(v){ P().animo[x.hoy()] = +v; x.guardar(); x.pintar(); };
      ACC.respirar = function(_, b){
        var c = document.getElementById('resp'), s = c.firstChild, n = 0, pasos = [['Inhala',4,'sube'],['Sostén',2,'sube'],['Suelta',6,'']];
        var parar = function(t){ clearTimeout(reloj); reloj = null; c.className = 'resp'; s.textContent = t; b.textContent = 'Empezar'; };
        if (reloj) return parar('Listo');
        b.textContent = 'Parar';
        (function sigue(){
          if (!c.isConnected) { reloj = null; return; }          // saiu da tela
          if (n === 15) return parar('Bien hecho');              // 5 ciclos de 12 s
          var p = pasos[n++ % 3]; s.textContent = p[0]; c.style.setProperty('--t', p[1] + 's'); c.className = 'resp ' + p[2];
          reloj = setTimeout(sigue, p[1] * 1000);
        })();
      };
      V.pesa = function(){ return ['Paz', tP('pesa') + '<p class="suave">¿Qué te quita la paz ahora?</p><section class="caja">' + filas(PAZ.pesos, 'peso') + '</section>', 'paz', 'hoy']; };
      V.peso = function(a){
        var m = PAZ.pesos.find(function(y){ return y.id === a; }); if (!m) return V.pesa();
        return ['Paz', '<h1>' + m.e + ' ' + m.t + '</h1><section class="hoy">' + verso(m.v) + '</section><p>' + m.l + '</p><section class="caja"><h2>Oración</h2><p class="verso">' + m.o + ' Amén.</p></section><section class="caja"><h2>Un paso ahora</h2><p>' + m.h + '</p></section><div class="dos"><button class="btn" data-a="ir" data-v="paz">Respirar</button><button class="btn sec" data-a="carga">Soltar una carga</button></div>', 'paz', 'pesa'];
      };
      V.soltar = function(){
        var l = P().cargas.slice().reverse(), vivas = l.filter(function(c){ return !c.r; }), n = l.length - vivas.length;
        var fila = function(c){ return '<li class="nota-d"><p>' + esc(c.t) + '</p><p class="suave chico">' + dia(c.f) + '</p><div class="fila"><button class="link" data-a="soltada" data-v="' + c.id + '">' + (c.m ? 'Ya lo hice' : 'La suelto') + '</button><button class="link" data-a="modBorrar" data-v="cargas/' + c.id + '">Borrar</button></div></li>'; };
        var grupo = function(t, p, g){ return g.length ? '<section class="caja"><h2>' + t + '</h2><p class="suave">' + p + '</p><ul class="lista">' + g.map(fila).join('') + '</ul></section>' : ''; };
        return ['Paz', tP('soltar') + '<section class="hoy">' + verso(["Echa sobre Jehová tu carga, y él te sustentará; no dejará para siempre caído al justo.","Salmo 55:22"]) + '<button class="btn" data-a="carga">Escribir una carga</button></section>' +
          grupo('En mis manos', 'Da un paso pequeño y márcalo.', vivas.filter(function(c){ return c.m; })) + grupo('En manos de Dios', 'No depende de ti. Entrégala las veces que haga falta.', vivas.filter(function(c){ return !c.m; })) +
          (n ? '<p class="nota">Ya soltaste ' + n + (n === 1 ? ' carga.' : ' cargas.') + '</p>' : ''), 'paz', 'hoy'];
      };
      ACC.carga = function(){ x.hoja('Escribir una carga', '<form data-f="carga"><label class="c">¿Qué te está pesando?<textarea class="in" name="t" rows="3" maxlength="500" autofocus></textarea></label><fieldset class="elige"><legend>¿Puedes hacer algo hoy?</legend><label><input type="radio" name="m" value="1"> Sí, está en mis manos</label><label><input type="radio" name="m" value="0"> No, la dejo en manos de Dios</label></fieldset><p class="err" role="alert"></p><button class="btn">Guardar</button></form>'); };
      ENV.carga = function(f){ var t = f.t.value.trim(); x.exigir(t, 'Escribe qué te pesa.'); x.exigir(f.m.value, 'Elige una de las dos opciones.'); P().cargas.push({id:x.id(), t:t, m:+f.m.value, f:x.hoy()}); x.listo('Carga anotada'); };
      ACC.soltada = function(k){ P().cargas.find(function(c){ return c.id === k; }).r = x.hoy(); x.guardar(); x.pintar(); x.decir('Una carga menos'); };
      V.sereno = function(a){
        var h = P().dias;
        if (a === '' || !PAZ.dias[+a]) return ['Paz', tP('sereno') + '<section class="caja"><h2>7 días de serenidad</h2>' + puntos(Object.keys(h).length) + camino(PAZ.dias, h, 'sereno') + '</section>', 'paz', 'hoy'];
        var i = +a, d = PAZ.dias[i];
        return ['Día ' + (i + 1) + ' de 7', '<h1>' + d.t + '</h1><section class="hoy">' + verso(d.v) + '</section><p>' + d.l + '</p><section class="caja"><h2>Tu práctica de hoy</h2><p>' + d.h + '</p>' + (d.ir ? '<button class="btn sec" data-a="ir" data-v="' + d.ir + '">' + d.b + '</button>' : '') + '</section>' + fin('sereno', i, h[i]), 'paz', 'sereno'];
      };

      ACC.modHecho = function(v){ var p = v.split('/'), o = p[0] === 'puente'; (o ? O() : P()).dias[p[1]] = x.hoy(); x.guardar(); x.decir('Día completado'); x.ir(o ? 'oracion' : 'sereno'); };
      ACC.modBorrar = function(v){ var p = v.split('/'); x.confirmar('¿Borrar esta nota?', 'No se puede deshacer.', 'Sí, borrar', function(){ var o = p[0] === 'pedidos' ? O() : P(); o[p[0]] = o[p[0]].filter(function(y){ return y.id !== p[1]; }); x.guardar(); x.pintar(); }); };
      return {V:V, ACC:ACC, ENV:ENV};
    }
  };
})();
