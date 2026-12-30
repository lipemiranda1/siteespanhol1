(function(){
  'use strict';
  var C = window.CONTENIDO, A = window.Almacen, M = window.MODULOS;
  var $ = function(s, r){ return (r || document).querySelector(s); };
  var raiz = $('#raiz'), hoja = $('#hoja'), aviso = $('#aviso');
  var U = null, E = null, acc = [];            // usuário, estado e módulos comprados
  var ruta = 'hoy', arg = '', mesVer = hoyISO().slice(0,7);
  var test = null, form = null, instalar = null;

  /* ---------- utilidades ---------- */
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function iso(d){ return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); }
  function hoyISO(){ return iso(new Date()); }
  function fecha(s){ var p = s.split('-'); return new Date(+p[0], p[1]-1, +(p[2] || 1)); }
  function id(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,6); }
  function suma(l, f){ return Math.round(l.reduce(function(a, x){ return a + f(x); }, 0) * 100) / 100; }
  function clase(c){ return c ? ' class="' + c + '"' : ''; }

  // aceita "1.234,50", "1,234.50", "15.000" e "12,5"
  function numero(s){
    s = String(s || '').replace(/[^\d.,]/g, '');
    if (!s) return 0;
    var a = s.lastIndexOf(','), b = s.lastIndexOf('.');
    if (a >= 0 && b >= 0) { var dec = a > b ? ',' : '.', mil = a > b ? '.' : ','; s = s.split(mil).join('').replace(dec, '.'); }
    else if (/^\d{1,3}([.,]\d{3})+$/.test(s)) s = s.replace(/[.,]/g, '');
    else s = s.replace(',', '.');
    var n = parseFloat(s);
    return isFinite(n) ? Math.min(Math.round(n * 100) / 100, 1e12) : 0;
  }
  function dinero(v){
    var sinDec = /CLP|COP|PYG|ARS|CRC/.test(E.moneda) || Number.isInteger(v);
    return new Intl.NumberFormat('es-' + E.pais, {style:'currency', currency:E.moneda, currencyDisplay:'narrowSymbol',
      minimumFractionDigits:sinDec ? 0 : 2, maximumFractionDigits:sinDec ? 0 : 2}).format(v);
  }
  function paraCampo(v){ return v ? String(v).replace('.', ',') : ''; }
  function paisProbable(){
    var z = ''; try { z = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch(e){}
    return C.FUSOS[z] || (z.indexOf('America/Argentina') === 0 ? 'AR' : 'MX');
  }
  function decir(t){ aviso.textContent = t; aviso.classList.add('on'); clearTimeout(decir.t); decir.t = setTimeout(function(){ aviso.classList.remove('on'); }, 2600); }
  function guardar(){ if (!A.guardar(E)) decir('No se pudo guardar. Libera espacio en tu navegador.'); }

  function nuevo(nombre){
    return {v:1, nombre:nombre || '', pais:'', moneda:'', diag:[], raiz:0, talento:null, hechos:{}, tx:[], limites:{}, deudas:[], meta:null, ideas:{}, orar:{dias:{}, pedidos:[]}, paz:{dias:{}, cargas:[], animo:{}}, biblia:null, comp:[], creado:hoyISO()};
  }

  /* ---------- cálculos ---------- */
  function delMes(m){ return E.tx.filter(function(x){ return x.f.slice(0,7) === m; }); }
  function resumen(m){
    var l = delMes(m), de = function(t){ return suma(l.filter(function(x){ return x.t === t; }), function(x){ return x.m; }); };
    var r = {ing:de('ingreso'), gas:de('gasto'), aho:de('ahorro')};
    r.disp = Math.round((r.ing - r.gas - r.aho) * 100) / 100;
    r.cat = {};
    l.forEach(function(x){ if (x.t === 'gasto') r.cat[x.c] = Math.round(((r.cat[x.c] || 0) + x.m) * 100) / 100; });
    return r;
  }
  function granero(){ return suma(E.tx.filter(function(x){ return x.t === 'ahorro'; }), function(x){ return x.m; }); }
  function saldo(d){ return Math.max(0, d.saldo - suma(E.tx.filter(function(x){ return x.d === d.id; }), function(x){ return x.m; })); }
  function plan(){
    var r = E.raiz || 1, orden = [r], out = [];
    for (var i = 1; i < 8; i++) if (i !== r) orden.push(i);
    orden.forEach(function(p){ C.PLAN[p].forEach(function(d, k){ out.push({k:p + '-' + k, p:p, d:d, n:out.length + 1}); }); });
    return out;
  }
  function siguiente(){ return plan().find(function(x){ return !E.hechos[x.k]; }); }
  function nHechos(){ return Object.keys(E.hechos).length; }
  function nombreIdea(i){ return (i.nombre && i.nombre[E.pais]) || i.t; }
  function puntaje(i){
    var t = E.talento; if (!t) return 0;
    return (i.hab.indexOf(t.hab) >= 0 ? 4 : 0) + (i.tie <= t.tie ? 2 : -1) + (i.cap <= t.cap ? 2 : -2) +
      (t.casa === 'igual' ? 0 : (t.casa === 'casa') === i.casa ? 1 : -1);
  }

  /* ---------- peças ---------- */
  var SVG = {
    hoy:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    dinero:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 15h2"/>',
    mas:'<path d="M12 5v14M5 12h14"/>',
    ideas:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.500c.7.700 1 1.500 1 2.500h6c0-1 .3-1.800 1-2.500A6 6 0 0 0 12 3z"/>',
    plan:'<path d="M4 5a2 2 0 0 1 2-2h14v15H6a2 2 0 0 0-2 2zM4 20a2 2 0 0 0 2 1h14M9 8h7"/>'
  };
  function ico(n){ return '<svg viewBox="0 0 24 24" aria-hidden="true">' + SVG[n] + '</svg>'; }
  function barra(v, max, c){ return '<div class="barra"><i' + clase(c) + ' style="width:' + (max > 0 ? Math.max(0, Math.min(100, v / max * 100)) : 0) + '%"></i></div>'; }
  function silo(pct){
    var alto = 88 * Math.max(0, Math.min(1, pct));
    return '<svg viewBox="0 0 100 118" role="img" aria-label="Granero lleno al ' + Math.round(pct * 100) + '%"><defs><clipPath id="s"><path d="M12 50C12 24 30 8 50 8s38 16 38 42v56a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6z"/></clipPath></defs>' +
      '<g clip-path="url(#s)"><rect width="100" height="118" fill="#f4e8c8"/><rect class="trigo" width="100" height="118" y="' + (112 - alto) + '" fill="#d4a537"/></g>' +
      '<path d="M12 50C12 24 30 8 50 8s38 16 38 42v56a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6zM12 50h76" fill="none" stroke="#7d5a0c" stroke-width="3"/></svg>';
  }
  function opciones(l){ return '<div class="ops">' + l.map(function(o){ return '<button data-a="responder" data-v="' + o[0] + '">' + (o[1] ? '<span>' + o[1] + '</span>' : '') + esc(o[2]) + '</button>'; }).join('') + '</div>'; }
  function campoClave(nombre, auto, etiqueta){
    return '<label class="c">' + etiqueta + '<span class="clave"><input class="in" name="' + nombre + '" type="password" autocomplete="' + auto + '" required><button type="button" data-a="verClave">Mostrar</button></span></label>';
  }

  /* ---------- entrada ---------- */
  function tema(m){ if (m) document.body.dataset.mod = m; else delete document.body.dataset.mod; }
  function puerta(modo, msg){
    tema('');
    document.title = 'El Granero de Salomón';
    var t = {
      crear:['Empieza a llenar tu granero','Ordena tu dinero, encuentra la raíz de la escasez y da un paso cada día.'],
      entrar:['Qué bueno verte de nuevo','Entra para seguir donde lo dejaste.'],
      recuperar:['Recupera tu acceso','Te enviamos un enlace para crear una contraseña nueva.'],
      nueva:['Crea tu contraseña nueva','Úsala la próxima vez que entres.']
    }[modo];
    var email = '<label class="c">Correo electrónico<input class="in" name="email" type="email" autocomplete="email" inputmode="email" required></label>';
    var campos = {
      crear:'<label class="c">¿Cómo te llamas?<input class="in" name="nombre" autocomplete="given-name" maxlength="40" required></label>' + email + campoClave('clave','new-password','Contraseña (mínimo 8 caracteres)'),
      entrar:email + campoClave('clave','current-password','Contraseña'),
      recuperar:email, nueva:campoClave('clave','new-password','Contraseña nueva (mínimo 8 caracteres)')
    }[modo];
    var boton = {crear:'Crear mi cuenta', entrar:'Entrar', recuperar:'Enviarme el enlace', nueva:'Guardar contraseña'}[modo];
    raiz.innerHTML = '<div class="puerta"><div><img class="logo" src="icono.svg" alt=""><div><h1>' + t[0] + '</h1><p style="margin-top:8px">' + t[1] + '</p></div><div class="panel">' +
      (modo === 'crear' || modo === 'entrar' ? '<div class="tabs"><button data-a="puerta" data-v="crear" aria-pressed="' + (modo === 'crear') + '">Crear cuenta</button><button data-a="puerta" data-v="entrar" aria-pressed="' + (modo === 'entrar') + '">Ya tengo cuenta</button></div>' : '') +
      (modo === 'crear' && A.NUBE && !msg ? '<p class="nota">Usa <b>el mismo correo de tu compra</b> en Hotmart.</p>' : '') +
      (msg ? '<p class="nota" role="status">' + esc(msg) + '</p>' : '') +
      '<form data-f="' + modo + '" novalidate>' + campos + '<p class="err" role="alert"></p><button class="btn">' + boton + '</button></form>' +
      (modo === 'entrar' && A.NUBE ? '<button class="link" data-a="puerta" data-v="recuperar">Olvidé mi contraseña</button>' : '') +
      (modo === 'recuperar' ? '<button class="link" data-a="puerta" data-v="entrar">Volver a entrar</button>' : '') +
      '</div>' + (A.NUBE ? '' : '<p class="chico">Versión de prueba: tu cuenta y tus datos se guardan solo en este navegador. Si lo borras, se pierden.</p>') + '</div></div>';
    scrollTo(0,0);
  }

  function tiene(m){ return acc.indexOf(m) >= 0; }
  async function abrir(){
    acc = await A.accesos();
    if (!acc.length) return sinCompra();
    var d = await A.cargar();
    E = Object.assign(nuevo(U.nombre), d || {});
    var m = M.RUTAS[location.hash.slice(1).split('/')[0]];
    if (tiene('granero') && !(m && tiene(m))) {        // o link direto de um módulo comprado não passa pelo diagnóstico
      if (!E.pais) return bienvenida();
      if (!E.diag.length) return empezarTest('diag');
    }
    leerRuta(); pintar();
  }
  function sinCompra(){
    tema('');
    raiz.innerHTML = '<div class="foco"><h1 tabindex="-1">Todavía no encontramos tu compra</h1><p>Buscamos con este correo:</p><p class="nota" style="overflow-wrap:anywhere"><b>' + esc(U.email) + '</b></p>' +
      '<section class="caja"><h2>Qué revisar</h2><ul class="pt"><li><b>¿Compraste con otro correo?</b> Cierra sesión y entra con el mismo correo que usaste en Hotmart.</li><li><b>¿Acabas de pagar?</b> Con tarjeta tarda unos minutos. En efectivo o por transferencia puede tardar más, hasta que el pago se confirme.</li></ul></section>' +
      '<button class="btn" data-a="revisar">Ya compré, revisar de nuevo</button><button class="btn sec" data-a="salir">Usar otro correo</button><p class="suave chico">Si ya pasó un día, contáctanos desde tu compra en Hotmart.</p></div>';
    scrollTo(0,0);
  }
  function selPais(v){
    return '<select class="in" name="pais">' + Object.keys(C.PAISES).map(function(k){ return '<option value="' + k + '"' + (k === v ? ' selected' : '') + '>' + C.PAISES[k][0] + ' (' + C.PAISES[k][1] + ')</option>'; }).join('') + '</select>';
  }
  function bienvenida(){
    tema('');
    raiz.innerHTML = '<div class="foco"><h1>Hola' + (E.nombre ? ', ' + esc(E.nombre) : '') + '. ¿Desde qué país nos acompañas?</h1><p class="suave">Así te mostramos tu moneda y las ideas con el nombre que se usa en tu país.</p>' +
      '<form data-f="pais"><label class="c">País' + selPais(paisProbable()) + '</label><button class="btn">Continuar</button></form></div>';
  }

  /* ---------- diagnósticos ---------- */
  function empezarTest(tipo){ test = {tipo:tipo, i:0, r:[]}; pintarTest(); }
  function pintarTest(){
    tema('');
    var diag = test.tipo === 'diag', total = diag ? C.DIAGNOSTICO.length + 1 : C.TALENTOS.length, q, ops;
    if (diag && test.i < C.DIAGNOSTICO.length) { q = C.DIAGNOSTICO[test.i].q; ops = C.DIAGNOSTICO[test.i].o.map(function(o, k){ return [k, '', o]; }); }
    else { var f = diag ? C.PAZ : C.TALENTOS[test.i]; q = f.q; ops = f.o; }
    var salir = diag ? E.diag.length : true;
    raiz.innerHTML = '<div class="foco"><div class="fila" style="min-height:44px">' + (test.i ? '<button class="link" data-a="testAtras">← Anterior</button>' : '<span class="suave">' + (diag ? 'Diagnóstico de raíz' : 'Test de talentos') + '</span>') +
      '<span class="suave chico">' + (test.i + 1) + ' de ' + total + '</span>' + (salir ? '<button class="link" data-a="testSalir">Salir</button>' : '') + '</div>' + barra(test.i, total) +
      '<h1 tabindex="-1">' + esc(q) + '</h1>' + opciones(ops) + (diag && !test.i ? '<p class="suave chico">Responde con honestidad. Nadie más ve tus respuestas.</p>' : '') + '</div>';
    scrollTo(0,0); $('h1').focus({preventScroll:true});
  }
  function responder(v){
    test.r[test.i++] = v;
    if (test.tipo === 'diag') {
      if (test.i <= C.DIAGNOSTICO.length) return pintarTest();
      var p = {}, paz = +v;
      C.DIAGNOSTICO.forEach(function(d, i){ p[d.p] = Math.round(test.r[i] / 3 * 100); });
      var peor = 1, val = function(k){ return p[k] - (k === paz ? 34 : 0); };   // o que tira a paz pesa um nível
      for (var k = 1; k < 8; k++) if (val(k) < val(peor) || (val(k) === val(peor) && k === paz)) peor = k;
      E.diag.push({f:hoyISO(), p:p, raiz:peor});
      if (!nHechos()) E.raiz = peor;                                            // plano em andamento não muda de ordem
      guardar(); test = null; return ir('raiz');
    }
    if (test.i < C.TALENTOS.length) return pintarTest();
    E.talento = {hab:test.r[0], tie:+test.r[1], cap:+test.r[2], casa:test.r[3]};
    guardar(); test = null; ir('ideas');
  }

  /* ---------- telas ---------- */
  var V = {};
  V.hoy = function(){
    var r = resumen(hoyISO().slice(0,7)), s = siguiente(), n = nHechos(), h = '';
    var hoyListo = Object.keys(E.hechos).some(function(k){ return E.hechos[k] === hoyISO(); });
    h += '<section class="hoy"><div class="dias" role="img" aria-label="' + n + ' de 21 días completados">' + plan().map(function(x, i){ return '<i' + (i < n ? ' class="si"' : '') + '></i>'; }).join('') + '</div>';
    if (!s) h += '<h2>Completaste los 21 días</h2><p>Repite el diagnóstico y mira cuánto avanzaste.</p><button class="btn" data-a="diag">Repetir mi diagnóstico</button>';
    else if (hoyListo) h += '<h2>El paso de hoy está hecho</h2><p>Descansa en eso. Lo que sigue: “' + s.d.t + '”.</p><button class="btn" data-a="dia" data-v="' + s.k + '">Adelantar el siguiente</button>';
    else h += '<p class="suave">Día ' + s.n + ' de 21 · Pilar de ' + C.PILARES[s.p].n + '</p><h2>' + s.d.t + '</h2><p>' + s.d.h + '</p><button class="btn" data-a="dia" data-v="' + s.k + '">Empezar mi día</button>';
    h += '</section>';

    var pasados = Object.keys(E.limites).filter(function(c){ return r.cat[c] > E.limites[c]; });
    if (pasados.length) h += '<p class="alerta">Pasaste tu límite en ' + pasados.map(function(c){ return C.GASTOS[c][1].toLowerCase(); }).join(' y ') + '. Revisa qué puedes pausar esta semana.</p>';

    h += '<section class="caja">';
    if (!r.ing && !r.gas && !r.aho) h += '<h2>¿Cuánto tienes para este mes?</h2><p class="suave">Anota tu primer ingreso y sabrás cuánto puedes gastar por día.</p><button class="btn" data-a="nuevoIngreso">Anotar un ingreso</button>';
    else {
      var quedan = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate() - new Date().getDate() + 1;
      h += '<h2>Te queda este mes</h2><p class="grande num' + (r.disp < 0 ? ' neg' : '') + '">' + dinero(r.disp) + '</p><p class="suave">' +
        (r.disp > 0 ? 'Son ' + dinero(Math.floor(r.disp / quedan * 100) / 100) + ' por día hasta fin de mes.' : r.ing ? 'Ya salió todo lo que entró. Anota solo lo indispensable.' : 'Todavía no anotas ingresos este mes.') +
        '</p><button class="link" data-a="ir" data-v="dinero">Ver mis gastos</button>';
    }
    h += '</section>' + tarjetaGranero();

    h += '<section class="caja"><h2>Para tu espíritu</h2><ul class="lista">' + ['oracion','paz','biblia'].filter(function(k){ return tiene(k) || M.INFO[k].pago; }).map(function(k){ var i = M.INFO[k]; return '<li><button class="item" data-a="ir" data-v="' + k + '"><span class="ic">' + i.e + '</span><span class="tx"><b>' + i.t + '</b><span class="suave chico">' + i.s + '</span></span>' + (tiene(k) ? '' : '<span class="sello">Agregar</span>') + '</button></li>'; }).join('') + '</ul></section>';

    var act = C.IDEAS.find(function(i){ var e = E.ideas[i.id], c = e ? Object.keys(e).length : 0; return c && c < i.pasos.length; });
    if (act) { var hechosI = Object.keys(E.ideas[act.id]).length;
      h += '<section class="caja"><h2>' + act.e + ' ' + nombreIdea(act) + '</h2><p>Siguiente paso: ' + act.pasos[act.pasos.findIndex(function(_, k){ return !E.ideas[act.id][k]; })] + '</p>' + barra(hechosI, act.pasos.length, 'ok') + '<button class="link" data-a="ir" data-v="idea/' + act.id + '">Continuar</button></section>';
    } else if (!E.talento) h += '<section class="caja"><h2>¿Qué puedes vender u ofrecer?</h2><p class="suave">Cuatro preguntas y te mostramos las ideas que mejor van contigo.</p><button class="btn sec" data-a="talentos">Hacer el test de talentos</button></section>';
    h += compartir();
    return ['Hola' + (E.nombre ? ', ' + esc(E.nombre) : ''), h];
  };
  function tarjetaGranero(){
    var g = granero();
    return '<section class="caja"><div class="silo">' + silo(E.meta ? g / E.meta.m : 0) + '<div><h2>' + (E.meta ? esc(E.meta.n) : 'Tu granero') + '</h2><p class="num"><b>' + dinero(g) + '</b>' + (E.meta ? ' de ' + dinero(E.meta.m) : '') + '</p>' +
      (E.meta ? '<p class="suave chico">' + (g >= E.meta.m ? '¡Meta cumplida! Elige la siguiente.' : 'Te faltan ' + dinero(E.meta.m - g)) + '</p>' : '<p class="suave chico">Ponle una meta, aunque sea pequeña.</p>') + '</div></div>' +
      '<div class="dos">' + (E.meta ? '<button class="btn" data-a="ahorrar" data-v="1">Guardar</button><button class="btn sec" data-a="ir" data-v="granero">Ver</button>' : '<button class="btn" data-a="meta">Elegir meta</button><button class="btn sec" data-a="ahorrar" data-v="1">Guardar algo</button>') + '</div></section>';
  }

  function sub(act){ return '<div class="tabs">' + [['dinero','Gastos'],['deudas','Deudas'],['granero','Granero']].map(function(t){ return '<button data-a="ir" data-v="' + t[0] + '" aria-pressed="' + (t[0] === act) + '">' + t[1] + '</button>'; }).join('') + '</div>'; }
  function filaTx(x){
    var c = x.t === 'ahorro' ? ['🏺', x.m < 0 ? 'Retiro del granero' : 'Guardado en el granero'] : (C.GASTOS[x.c] || C.INGRESOS[x.c] || ['🧾','Otro']);
    return '<li><button class="item" data-a="editar" data-v="' + x.id + '"><span class="ic">' + c[0] + '</span><span class="tx"><b>' + (esc(x.n) || c[1]) + '</b><span class="suave chico">' + (x.n ? c[1] + ' · ' : '') + fecha(x.f).toLocaleDateString('es', {day:'numeric', month:'short'}) + '</span></span><span class="va num' + (x.t === 'ingreso' ? ' pos' : '') + '">' + (x.t === 'ingreso' ? '+' : x.t === 'gasto' ? '−' : '') + dinero(Math.abs(x.m)) + '</span></button></li>';
  }
  V.dinero = function(){
    var r = resumen(mesVer), l = delMes(mesVer).sort(function(a, b){ return b.f.localeCompare(a.f) || b.id.localeCompare(a.id); });
    var cats = Object.keys(C.GASTOS).filter(function(c){ return r.cat[c] || E.limites[c]; }).sort(function(a, b){ return (r.cat[b] || 0) - (r.cat[a] || 0); });
    var esHoy = mesVer === hoyISO().slice(0,7);
    var h = sub('dinero') + '<div class="mes"><button data-a="mes" data-v="-1" aria-label="Mes anterior">‹</button><b>' + fecha(mesVer).toLocaleDateString('es', {month:'long', year:'numeric'}) + '</b><button data-a="mes" data-v="1" aria-label="Mes siguiente"' + (esHoy ? ' disabled style="opacity:.25"' : '') + '>›</button></div>';
    h += '<section class="caja"><p class="suave">Te queda</p><p class="grande num' + (r.disp < 0 ? ' neg' : '') + '">' + dinero(r.disp) + '</p>' + barra(r.gas + Math.max(0, r.aho), r.ing, r.disp < 0 ? 'pasa' : '') +
      '<div class="fila"><span>Entró</span><b class="num pos">' + dinero(r.ing) + '</b></div><div class="fila"><span>Gastaste</span><b class="num">' + dinero(r.gas) + '</b></div>' + (r.aho ? '<div class="fila"><span>' + (r.aho > 0 ? 'Guardaste' : 'Sacaste del granero') + '</span><b class="num">' + dinero(Math.abs(r.aho)) + '</b></div>' : '') + '</section>';
    if (!l.length) h += '<section class="caja"><h2>Aún no hay nada anotado</h2><p class="suave">Empieza por lo último que pagaste. Toma 10 segundos.</p><button class="btn" data-a="nuevo">Anotar un gasto</button></section>';
    if (cats.length) {
      h += '<section class="caja"><div class="fila"><h2>En qué se va</h2><button class="link" data-a="limites">Poner límites</button></div>';
      if (r.gas && r.cat[cats[0]] / r.gas > .3) h += '<p class="nota">De cada 100 que gastas, ' + Math.round(r.cat[cats[0]] / r.gas * 100) + ' se van en <b>' + C.GASTOS[cats[0]][1].toLowerCase() + '</b>.</p>';
      h += '<div>' + cats.map(function(c){ var v = r.cat[c] || 0, m = E.limites[c]; return '<div class="cat"><div class="fila"><span>' + C.GASTOS[c][0] + ' ' + C.GASTOS[c][1] + '</span><b class="num">' + dinero(v) + '</b></div>' + barra(v, m || r.gas, m ? (v > m ? 'pasa' : 'ok') : '') + (m ? '<div class="chico ' + (v > m ? 'neg' : 'suave') + '">' + (v > m ? 'Pasaste el límite por ' + dinero(v - m) : 'Quedan ' + dinero(m - v) + ' de ' + dinero(m)) + '</div>' : '') + '</div>'; }).join('') + '</div></section>';
    }
    if (l.length) h += '<section class="caja"><h2>Movimientos</h2><ul class="lista">' + l.map(filaTx).join('') + '</ul></section>';
    return ['Mi dinero', h];
  };
  V.deudas = function(){
    var l = E.deudas.map(function(d){ return {d:d, s:saldo(d)}; }).sort(function(a, b){ return (a.s ? a.s : 1e15) - (b.s ? b.s : 1e15); });
    var total = suma(l, function(x){ return x.s; }), ini = suma(E.deudas, function(d){ return d.saldo; }), h = sub('deudas');
    if (!l.length) return ['Mi dinero', h + '<section class="caja"><h2>Escribe lo que debes, sin vergüenza</h2><p>En una lista, las deudas dejan de dar vueltas en la cabeza. Te mostramos un orden para pagarlas.</p><button class="btn" data-a="deuda">Agregar una deuda</button></section>'];
    h += '<section class="caja"><p class="suave">Debes en total</p><p class="grande num">' + dinero(total) + '</p>' + barra(ini - total, ini, 'ok') + '<p class="suave chico">Ya pagaste ' + dinero(ini - total) + ' desde que empezaste.</p></section>';
    h += '<p class="nota">Paga la cuota de todas y pon lo extra en la primera. Van de menor a mayor para que ganes una victoria pronto. Si alguna cobra intereses mucho más altos, conviene atacarla antes.</p>';
    h += l.map(function(x, i){
      var fin = !x.s, meses = x.d.cuota ? Math.ceil(x.s / x.d.cuota) : 0;
      return '<section class="caja"><div class="fila"><h2>' + (fin ? '✅ ' : '') + esc(x.d.n) + '</h2><b class="num">' + (fin ? 'Pagada' : dinero(x.s)) + '</b></div>' + barra(x.d.saldo - x.s, x.d.saldo, 'ok') +
        (fin ? '' : '<p class="suave chico">' + (i === 0 ? '<b>Esta va primero.</b> ' : '') + (meses ? 'Con ' + dinero(x.d.cuota) + ' al mes, unos ' + meses + (meses === 1 ? ' mes' : ' meses') + ', sin contar intereses.' : '') + '</p>') +
        '<div class="dos">' + (fin ? '' : '<button class="btn" data-a="pagar" data-v="' + x.d.id + '">Anotar pago</button>') + '<button class="btn sec" data-a="deuda" data-v="' + x.d.id + '">Editar</button></div></section>';
    }).join('') + '<button class="btn sec" data-a="deuda">Agregar otra deuda</button>';
    return ['Mi dinero', h];
  };
  V.granero = function(){
    var l = E.tx.filter(function(x){ return x.t === 'ahorro'; }).sort(function(a, b){ return b.f.localeCompare(a.f) || b.id.localeCompare(a.id); }), g = granero();
    return ['Mi dinero', sub('granero') + '<section class="caja"><div class="silo">' + silo(E.meta ? g / E.meta.m : 0) + '<div><p class="suave">' + (E.meta ? esc(E.meta.n) : 'Guardado') + '</p><p class="grande num">' + dinero(g) + '</p>' + (E.meta ? '<p class="suave">Meta: ' + dinero(E.meta.m) + '</p>' : '') + '</div></div>' +
      '<button class="btn" data-a="ahorrar" data-v="1">Guardar en el granero</button><div class="dos"><button class="btn sec" data-a="meta">' + (E.meta ? 'Cambiar meta' : 'Elegir meta') + '</button>' + (g > 0 ? '<button class="btn sec" data-a="ahorrar" data-v="-1">Sacar</button>' : '') + '</div></section>' +
      '<p class="nota">La app lleva la cuenta, pero no guarda tu dinero. Sepáralo en una cuenta o lugar seguro.</p>' +
      (l.length ? '<section class="caja"><h2>Historia de tu granero</h2><ul class="lista">' + l.map(filaTx).join('') + '</ul></section>' : '')];
  };

  V.plan = function(){
    var s = siguiente(), ult = 0, u = E.diag[E.diag.length - 1];
    var h = '<section class="caja"><div class="fila"><h2>' + nHechos() + ' de 21 días</h2><button class="link" data-a="ir" data-v="raiz">Ver mi diagnóstico</button></div>' + barra(nHechos(), 21, 'ok') + '<p class="suave">Tu plan empieza por ' + C.PILARES[E.raiz || u.raiz].n + ', el pilar que más lo necesitaba.</p></section><section class="caja">';
    plan().forEach(function(x){
      if (x.p !== ult) { h += '<h3' + (ult ? ' style="margin-top:22px"' : '') + '>' + C.PILARES[x.p].e + ' ' + C.PILARES[x.p].n + '</h3>'; ult = x.p; }
      var si = E.hechos[x.k], ya = s && s.k === x.k;
      h += '<button class="dia' + (si ? ' si' : ya ? ' ya' : '') + '" style="margin-top:0" data-a="dia" data-v="' + x.k + '"><span class="n">' + (si ? '✓' : x.n) + '</span><b>' + x.d.t + '</b></button>';
    });
    return ['Plan de 21 días', h + '</section>'];
  };
  V.dia = function(k){
    var x = plan().find(function(y){ return y.k === k; }); if (!x) return V.plan();
    var d = x.d, si = E.hechos[k];
    return ['Día ' + x.n + ' de 21', '<p class="suave">Pilar de ' + C.PILARES[x.p].n + '</p><h1>' + d.t + '</h1><section class="hoy"><p class="verso">“' + d.v + '”</p><p class="suave">' + d.r + '</p></section><p>' + d.l + '</p>' +
      '<section class="caja"><h2>Tu tarea de hoy</h2><p>' + d.h + '</p>' + (d.ir ? '<button class="btn sec" data-a="tarea" data-v="' + d.ir + '">' + d.b + '</button>' : '') + '</section>' +
      '<section class="caja"><h2>Oración</h2><p class="verso">' + d.o + ' Amén.</p></section>' +
      (si ? '<p class="nota">Completaste este día. Puedes releerlo cuando quieras.</p><button class="btn sec" data-a="ir" data-v="plan">Volver al plan</button>' : '<button class="btn" data-a="hecho" data-v="' + k + '">Ya hice mi tarea</button>') + '<p class="suave chico">Texto bíblico: Reina-Valera 1909.</p>', 'plan'];
  };
  V.raiz = function(){
    var u = E.diag[E.diag.length - 1], a = E.diag.length > 1 ? E.diag[E.diag.length - 2] : null, p = C.PILARES[u.raiz];
    var nivel = function(v){ return ['Por empezar','Débil','En camino','Firme'][Math.round(v / 33.4)]; };
    var h = '<section class="hoy"><p style="font-size:2.4rem;line-height:1">' + p.e + '</p><h2>' + p.raiz + '</h2><p>' + p.d + '</p></section><section class="caja"><h2>Tu primer paso</h2><p>' + p.paso + '</p>' +
      (u.raiz === 6 ? '<button class="btn sec" data-a="talentos">Hacer el test de talentos</button>' : '') + '</section><section class="caja"><h2>Tus 7 pilares</h2><div class="medidas">';
    for (var k = 1; k < 8; k++) { var dif = a ? u.p[k] - a.p[k] : 0;
      h += '<div><div class="fila"><span>' + C.PILARES[k].e + ' ' + C.PILARES[k].n + '</span><span class="suave">' + nivel(u.p[k]) + (dif ? (dif > 0 ? ' <b class="pos">↑ subió</b>' : ' <b class="neg">↓ bajó</b>') : '') + '</span></div>' + barra(Math.max(4, u.p[k]), 100, u.p[k] > 60 ? 'ok' : '') + '</div>'; }
    h += '</div><p class="suave chico">Es una orientación según tus respuestas, no una asesoría financiera.</p></section>' +
      (nHechos() ? '<button class="btn" data-a="ir" data-v="plan">Volver a mi plan</button>' : '<button class="btn" data-a="dia" data-v="' + siguiente().k + '">Empezar mi plan de 21 días</button>') + '<button class="btn sec" data-a="diag">Repetir el diagnóstico</button>';
    return ['Tu diagnóstico', h, 'plan'];
  };

  var CAP = ['Casi sin inversión','Poca inversión','Algo de capital'], TIE = ['','Pocas horas','Medio tiempo','Muchas horas'];
  function subIdeas(act){ return '<div class="tabs t4">' + [['ideas','Negocios'],['ia','Con IA'],['videos','Videos'],['invertir','Invertir']].map(function(t){ return '<button data-a="ir" data-v="' + t[0] + '" aria-pressed="' + (t[0] === act) + '">' + t[1] + '</button>'; }).join('') + '</div>'; }
  function filaVideo(t, canal, url){ return '<li><a class="item" style="text-decoration:none" target="_blank" rel="noopener" href="' + url + '"><span class="ic">▶️</span><span class="tx"><b>' + t + '</b>' + (canal ? '<span class="suave chico">' + canal + '</span>' : '') + '</span><span aria-hidden="true">↗</span></a></li>'; }
  function listas(ks){ return ks.map(function(k){ var p = C.PLAYLISTS[k]; return filaVideo(p[0], p[1], 'https://www.youtube.com/playlist?list=' + p[2]); }).join(''); }
  function buscar(t, q){ return filaVideo(t, 'Buscar en YouTube', 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q)); }
  function tarjetaIdea(i, sello){
    var c = Object.keys(E.ideas[i.id] || {}).length;
    return '<button class="caja idea" data-a="ir" data-v="idea/' + i.id + '"><span class="em">' + i.e + '</span><span style="margin:0">' + (sello ? '<span class="sello">Va contigo</span>' : '') + '<b>' + nombreIdea(i) + '</b><span>' + i.s + '</span><span class="meta">' + (i.calcTipo ? 'Ahorro, no ganancia' : CAP[i.cap] + ' · ' + TIE[i.tie]) + (c ? ' · ' + c + ' de ' + i.pasos.length + ' pasos' : '') + '</span></span></button>';
  }
  V.ia = function(){
    return ['Ideas de ingreso', subIdeas('ia') + '<section class="hoy"><h2>La IA ayuda, tú pones el trato</h2><p>No necesitas programar. Usa la IA para ir más rápido y ofrece el resultado a negocios y familias que ya conoces.</p></section>' +
      '<section class="caja"><h2>Empieza por aquí</h2><p class="suave">Si nunca has usado IA, mira primero los videos básicos.</p><ul class="lista">' + listas(['gpt','gpt2']) + '</ul></section>' +
      C.IDEAS.filter(function(i){ return i.ia; }).map(function(i){ return tarjetaIdea(i); }).join('') +
      '<p class="alerta">Desconfía de cursos o “robots” que prometen dinero automático con IA. Revisa siempre lo que la IA escribe: puede inventar datos.</p>', 'ideas', ''];
  };
  V.videos = function(){
    return ['Ideas de ingreso', subIdeas('videos') + '<p class="suave">Elige un tema. Cada lista se abre en YouTube, gratis y en español.</p>' + C.DINERO_CON.map(function(g, n){
      return '<details class="caja grupo"' + (n ? '' : ' open') + '><summary><span>' + g[0] + '</span>' + g[1] + '</summary><ul class="lista">' + listas(g[2]) + '</ul></details>'; }).join('') +
      '<p class="suave chico">Los videos son de sus autores y no tienen relación con esta app. Algunos pueden ofrecer cursos de pago: no necesitas comprarlos para empezar.</p>', 'ideas', ''];
  };
  V.invertir = function(){
    var I = C.INVERTIR, s = I.seguro[E.pais], pais = C.PAISES[E.pais][0], g = s || I.general;
    var h = subIdeas('invertir') + '<section class="hoy"><p class="verso">“Los pensamientos del solícito ciertamente van a abundancia; mas todo presuroso, indefectiblemente a pobreza.”</p><p class="suave">Proverbios 21:5</p></section>';
    h += '<section class="caja"><h2>Antes de invertir</h2><p class="suave">Si todavía no puedes marcar todo, tu mejor inversión es completar lo que falta.</p><div>' + I.pasos.map(function(p, n){ return '<label class="paso"><input type="checkbox" data-inv="' + n + '"' + (E.invertir && E.invertir[n] ? ' checked' : '') + '><span>' + p + '</span></label>'; }).join('') + '</div><div class="dos"><button class="btn sec" data-a="ir" data-v="granero">Mi granero</button><button class="btn sec" data-a="ir" data-v="deudas">Mis deudas</button></div></section>';
    h += '<section class="caja"><h2>Invierte con seguridad</h2><p><b>' + g[0] + '.</b> ' + g[1] + '</p><ul class="lista">' + (s ? listas([s[2]]) : '') + (E.pais === 'AR' ? listas(['bolsaar']) : '') + buscar('Inversiones de bajo riesgo en ' + pais, 'inversiones de bajo riesgo para principiantes en ' + pais) + '</ul><p class="suave chico">Las tasas y las reglas cambian. Confirma los datos en el sitio oficial antes de decidir. Bajo riesgo no significa cero riesgo.</p></section>';
    h += '<section class="caja"><h2>Multiplica tu patrimonio</h2><p>A largo plazo, muchas personas reparten su dinero en fondos o ETF, que reúnen muchas empresas. Su valor sube y baja, y puedes perder dinero.</p><ul class="lista">' + listas(I.crecer) + '</ul></section>';
    h += '<section class="caja"><h2>El poder de la constancia</h2><p class="suave">Mira cómo crece un aporte mensual. Es un ejemplo, no una promesa.</p><form data-f="nada">' + ['Aporte por mes','Tasa anual en %','Años'].map(function(c, n){ return '<label class="c">' + c + '<input class="in" inputmode="decimal" autocomplete="off" data-calc="' + n + '"></label>'; }).join('') + '</form><div id="calc" aria-live="polite"><p class="suave">Llena los campos para ver el resultado.</p></div></section>';
    h += '<section class="alerta"><b>Señales de estafa</b><ul class="pt" style="margin-top:6px"><li>Prometen ganancias altas y sin riesgo.</li><li>Te apuran: “solo hoy”, “últimos lugares”.</li><li>Ganas por invitar a otros.</li><li>Piden depositar a la cuenta de una persona.</li><li>Usan la fe o la iglesia para que no hagas preguntas.</li></ul><p style="margin-top:8px">Verifica la institución con ' + (I.regulador[E.pais] || 'la autoridad financiera de tu país') + '.</p></section>';
    return ['Ideas de ingreso', h + '<p class="suave chico">Contenido educativo. No es asesoría ni recomendación de inversión.</p>', 'ideas', ''];
  };
  V.ideas = function(){
    var l = C.IDEAS.filter(function(i){ return !i.ia; }), top = [];
    if (E.talento) { l.sort(function(a, b){ return puntaje(b) - puntaje(a); }); top = l.filter(function(i){ return i.id !== 'tanda'; }).slice(0, 3); l = top.concat(l.filter(function(i){ return top.indexOf(i) < 0; })); }
    var h = subIdeas('ideas'); h += E.talento ? '<div class="fila"><p class="suave">Ordenadas según tus talentos.</p><button class="link" data-a="talentos">Repetir test</button></div>'
      : '<section class="hoy"><h2>¿Cuál idea va contigo?</h2><p>Responde 4 preguntas y ordenamos la lista según lo que sabes hacer, tu tiempo y tu dinero.</p><button class="btn" data-a="talentos">Hacer el test</button></section>';
    h += l.map(function(i){ return tarjetaIdea(i, top.indexOf(i) >= 0); }).join('');
    return ['Ideas de ingreso', h + '<p class="suave chico">Son ideas para probar en pequeño. Lo que ganes depende de tu zona, tu tiempo y tus clientes. No te endeudes para empezar.</p>'];
  };
  V.idea = function(k){
    var i = C.IDEAS.find(function(x){ return x.id === k; }); if (!i) return V.ideas();
    var e = E.ideas[k] || {}, li = function(l){ return '<ul class="pt">' + l.map(function(x){ return '<li>' + x + '</li>'; }).join('') + '</ul>'; };
    var h = '<div><h1>' + i.e + ' ' + nombreIdea(i) + '</h1><p class="meta">' + (i.calcTipo ? 'Ahorro en grupo, no ganancia' : CAP[i.cap] + ' · ' + TIE[i.tie] + (i.casa ? ' · Desde casa' : '')) + '</p></div><p>' + i.por + '</p>';
    if (i.antes) h += '<section class="caja"><h2>El mismo producto, otro anuncio</h2><div class="comp">' + [['mal','Como lo encuentras',i.antes],['bien','Como lo publicas',i.despues]].map(function(x){ return '<div class="' + x[0] + '"><b>' + x[1] + '</b>' + x[2].map(function(t){ return '<p>' + t + '</p>'; }).join('') + '</div>'; }).join('') + '</div></section>';
    h += '<section class="caja"><h2>Paso a paso</h2><p class="suave" id="avance">' + avance(i) + '</p><div>' + i.pasos.map(function(p, n){ return '<label class="paso"><input type="checkbox" data-paso="' + n + '"' + (e[n] ? ' checked' : '') + '><span>' + p + '</span></label>'; }).join('') + '</div></section>';
    h += '<section class="caja"><h2>Qué necesitas</h2>' + li(i.mat) + '</section>';
    var ej = i.calcTipo ? ['Personas en el grupo','Aporte de cada una'] : i.calc;
    h += '<section class="caja"><h2>' + (i.calcTipo ? 'Calcula tu turno' : 'Calcula tu ganancia') + '</h2><form data-f="nada">' + ej.map(function(c, n){ return '<label class="c">' + c + '<input class="in" inputmode="decimal" autocomplete="off" data-calc="' + n + '"></label>'; }).join('') + '</form><div id="calc" aria-live="polite"><p class="suave">Llena los campos para ver el resultado.</p></div></section>';
    if (i.prompt) h += '<section class="caja"><h2>Pídeselo así a la IA</h2><p class="nota">' + i.prompt + '</p>' + (i.prompt.indexOf('[') >= 0 ? '<p class="suave chico">Cambia lo que está entre [corchetes].</p>' : '') + '<button class="btn sec" data-a="copiar" data-v="prompt">Copiar instrucción</button></section>';
    h += '<section class="caja"><h2>Mensaje listo para enviar</h2><p class="msg">' + i.msg + '</p><div class="dos"><button class="btn sec" data-a="copiar">Copiar</button><a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(i.msg) + '">WhatsApp</a></div></section>';
    h += '<section class="caja"><h2>Trucos que ayudan</h2>' + li(i.trucos) + '</section><section class="alerta"><b>Ten cuidado</b><p style="margin-top:4px">' + i.ojo + '</p></section>';
    h += '<section class="caja"><h2>Aprende en YouTube</h2><ul class="lista">' + listas(i.listas) + i.videos.map(function(v){ return /^https:/.test(v[1]) ? filaVideo(v[0], '', v[1]) : buscar(v[0], v[1]); }).join('') + '</ul><p class="suave chico">Son videos de otros autores. Desconfía de quien promete dinero rápido.</p></section>';
    if (!i.calcTipo) h += '<button class="btn" data-a="venta">Anotar una venta</button>';
    return ['Idea', h, 'ideas', i.ia ? 'ia' : 'ideas'];
  };
  function avance(i){ var c = Object.keys(E.ideas[i.id] || {}).length; return c === i.pasos.length ? '¡Completaste todos los pasos!' : c ? c + ' de ' + i.pasos.length + ' pasos hechos' : 'Marca cada paso cuando lo termines.'; }
  function calcular(){
    var i = C.IDEAS.find(function(x){ return x.id === arg; }), n = Array.from(document.querySelectorAll('[data-calc]')).map(function(x){ return numero(x.value); }), o = $('#calc');
    if (ruta === 'invertir') return crecer(n, o);
    if (n.some(function(x, k){ return !x && !(k === 0 && !i.calcTipo && $('[data-calc="0"]').value.trim()); })) { o.innerHTML = '<p class="suave">Llena los campos para ver el resultado.</p>'; return; }
    if (i.calcTipo) { var per = Math.floor(n[0]); o.innerHTML = '<div class="res"><p>En tu turno recibes</p><p class="grande num">' + dinero(per * n[1]) + '</p><p class="chico">Es lo mismo que habrás aportado en ' + per + ' fechas, contando la tuya.</p></div>'; return; }
    var g = n[1] - n[0];
    o.innerHTML = g > 0 ? '<div class="res"><p>Te quedan ' + dinero(g) + ' por cada venta</p><p class="grande num">' + dinero(g * n[2]) + '</p><p class="chico">por semana, si vendes ' + n[2] + '. Tu margen es del ' + Math.round(g / n[1] * 100) + '%.</p></div>'
      : '<div class="res mal"><b>Con ese precio no ganas.</b><p>Sube el precio o baja el costo antes de vender.</p></div>';
  }

  function crecer(n, o){
    if (!n[0] || !n[2]) { o.innerHTML = '<p class="suave">Llena los campos para ver el resultado.</p>'; return; }
    if (n[1] > 30 || n[2] > 50) { o.innerHTML = '<div class="res mal"><b>' + (n[1] > 30 ? 'Esa tasa no es realista a largo plazo.' : 'Prueba con 50 años o menos.') + '</b>' + (n[1] > 30 ? '<p>Si alguien te la promete, desconfía.</p>' : '') + '</div>'; return; }
    var m = Math.round(n[2] * 12), i = n[1] / 1200, puesto = n[0] * m, total = i ? n[0] * (Math.pow(1 + i, m) - 1) / i : puesto;
    o.innerHTML = '<div class="res"><p>Podrías juntar</p><p class="grande num">' + dinero(Math.round(total)) + '</p><p class="chico">Tú aportas ' + dinero(Math.round(puesto)) + ' y los intereses suman ' + dinero(Math.round(total - puesto)) + '. No descuenta inflación, impuestos ni comisiones, y la tasa real varía.</p></div>';
  }

  V.perfil = function(){
    return ['Mi cuenta', '<section class="caja"><form data-f="perfil"><label class="c">Nombre<input class="in" name="nombre" maxlength="40" value="' + esc(E.nombre) + '" required></label><label class="c">País y moneda' + selPais(E.pais) + '</label><p class="suave chico">Cambiar de moneda no convierte los montos ya anotados.</p><p class="err" role="alert"></p><button class="btn">Guardar cambios</button></form></section>' +
      '<section class="caja"><h2>Acceso</h2><p class="suave" style="overflow-wrap:anywhere">' + esc(U.email) + '</p><p class="suave chico">' + (A.NUBE ? 'Tus datos se guardan en tu cuenta.' : 'Versión de prueba: tus datos están solo en este navegador.') + '</p><button class="btn sec" data-a="cambiarClave">Cambiar contraseña</button></section>' +
      (instalar ? '<button class="btn sec" data-a="instalar">Instalar en mi teléfono</button>' : '') +
      '<button class="btn sec" data-a="exportar">Descargar mis movimientos</button><button class="btn sec" data-a="salir">Cerrar sesión</button><button class="btn rojo" data-a="borrar">Borrar todos mis datos</button>'];
  };

  /* ---------- convite: 3 pessoas ---------- */
  function compartir(donde){
    var n = (E.comp || []).length, url = 'https://lossecretosdesalomon.netlify.app/quiz.html?utm_source=app&utm_medium=compartir&utm_campaign=' + (donde || 'granero');
    var t = donde === 'biblia' ? 'Estoy leyendo la Biblia en 1 año, unos minutos al día. Me gustaría que avancemos juntos. La leo en la app El Granero de Salomón: ' + url
      : 'Estoy ordenando mi dinero con la app El Granero de Salomón y me acordé de ti. Me gustaría que avancemos juntos. Mira de qué trata: ' + url;
    return '<section class="caja invita"><h2>Comparte con 3 personas</h2><p>Piensa en tres personas que quieres ver avanzar a tu lado.</p><p class="verso">“Hay quienes reparten, y les es añadido más.”</p><p class="suave">Proverbios 11:24</p>' +
      '<div class="tres" role="img" aria-label="' + Math.min(n, 3) + ' de 3 personas">' + [0,1,2].map(function(i){ return '<i' + (i < n ? ' class="si"' : '') + '>' + (i < n ? '✓' : i + 1) + '</i>'; }).join('') + '</div>' +
      (n >= 3 ? '<p class="nota">Ya compartiste con 3 personas. Pregúntales esta semana cómo van.</p>' : '') +
      '<a class="btn' + (n >= 3 ? ' sec' : '') + '" target="_blank" rel="noopener" data-a="compartido" href="https://wa.me/?text=' + encodeURIComponent(t) + '">' + (n >= 3 ? 'Compartir con alguien más' : 'Compartir por WhatsApp') + '</a></section>';
  }

  /* ---------- módulos à parte (oração, paz e Bíblia) ---------- */
  var MOD = M.crear({E:function(){ return E; }, esc:esc, id:id, hoy:hoyISO, fecha:fecha, hoja:abrirHoja, listo:listo, guardar:guardar, pintar:function(){ pintar(); }, ir:function(r){ ir(r); }, decir:decir, confirmar:confirmar, exigir:function(ok, m){ exigir(ok, m); }, compartir:compartir});
  Object.assign(V, MOD.V);
  function candado(k){
    var i = M.INFO[k], url = i.pago + '?checkoutMode=10&src=app&email=' + encodeURIComponent(U.email);
    return [i.t, '<section class="hoy"><p style="font-size:2.4rem;line-height:1">' + i.e + '</p><h2>' + i.t + '</h2><p>' + i.s + '.</p></section><section class="caja"><h2>Qué incluye</h2><ul class="pt">' + i.d.map(function(x){ return '<li>' + x + '</li>'; }).join('') + '</ul></section>' +
      '<a class="btn" target="_blank" rel="noopener" href="' + esc(url) + '">Ver precio y agregar</a><button class="btn sec" data-a="revisar">Ya lo compré</button><p class="suave chico">Compra con este mismo correo (' + esc(U.email) + ') para que se active en tu cuenta.</p>', k, 'hoy'];
  }

  /* ---------- pintar e navegar ---------- */
  function pintar(){
    var m = M.RUTAS[ruta], solo = !tiene('granero');
    if (solo && !m && ruta !== 'perfil') { ruta = acc[0]; arg = ''; m = ruta; }
    var v = m && !tiene(m) ? candado(m) : V[ruta](arg), sec = v[2] || ({deudas:'dinero', granero:'dinero'}[ruta] || ruta), volver = v.length > 3 ? v[3] : v[2] || (ruta === 'perfil' ? 'hoy' : '');
    var nav = function(k, t){ return '<button data-a="ir" data-v="' + k + '"' + (sec === k ? ' aria-current="page"' : '') + '>' + ico(k) + t + '</button>'; };
    if (solo) volver = ruta === 'perfil' ? acc[0] : v[3] === 'hoy' ? '' : v[3];
    tema(m || '');
    raiz.innerHTML = '<header class="cab"><div>' + (volver ? '<button class="volver" data-a="ir" data-v="' + volver + '" aria-label="Volver">‹</button>' : '') + '<h1>' + v[0] + '</h1>' + (ruta === 'perfil' ? '' : '<button class="perfil" data-a="ir" data-v="perfil" aria-label="Mi cuenta">' + esc((E.nombre || U.email).charAt(0).toUpperCase()) + '</button>') + '</div></header><main>' + v[1] + '</main>' +
      (solo ? '' : '<nav class="nav" aria-label="Principal"><div>' + nav('hoy','Hoy') + nav('dinero','Dinero') + '<button class="mas" data-a="nuevo" aria-label="Anotar un gasto o ingreso">' + ico('mas') + '</button>' + nav('plan','Plan') + nav('ideas','Ideas') + '</div></nav>');
  }
  function leerRuta(){
    var p = location.hash.slice(1).split('/');
    ruta = Object.prototype.hasOwnProperty.call(V, p[0]) ? p[0] : 'hoy'; arg = p[1] || '';
  }
  function ir(r){ if (location.hash === '#' + r) { leerRuta(); pintar(); scrollTo(0,0); } else location.hash = r; }
  window.addEventListener('hashchange', function(){
    if (!E) return;
    leerRuta(); var m = M.RUTAS[ruta];
    if (tiene('granero') && !(m && tiene(m)) && ruta !== 'perfil') { if (!E.pais) return bienvenida(); if (!E.diag.length) return empezarTest('diag'); }
    test = null; if (hoja.open) hoja.close();
    leerRuta(); pintar(); scrollTo(0,0);
  });

  /* ---------- folhas (formulários) ---------- */
  function abrirHoja(titulo, html){
    hoja.innerHTML = '<div class="int"><div class="fila"><h2 id="hojaT">' + titulo + '</h2><button class="x" data-a="cerrar" aria-label="Cerrar">×</button></div>' + html + '</div>';
    if (!hoja.open) hoja.showModal();
  }
  function monto(v, et){ return '<label class="c">' + (et || 'Monto en ' + E.moneda) + '<input class="in monto num" name="m" inputmode="decimal" autocomplete="off" placeholder="0" value="' + paraCampo(v) + '" autofocus></label>'; }
  var FIN = '<p class="err" role="alert"></p><button class="btn">Guardar</button>';
  function hojaTx(x){
    form = Object.assign({t:'gasto', c:'', m:0, n:'', f:hoyISO()}, x || {});
    if (form.t === 'ahorro') return hojaAhorro(form.m < 0 ? -1 : 1, form);
    pintarTx();
  }
  function pintarTx(){
    var cats = form.t === 'gasto' ? C.GASTOS : C.INGRESOS;
    abrirHoja(form.id ? 'Editar movimiento' : 'Anotar', (form.d ? '' : '<div class="tabs"><button data-a="tipo" data-v="gasto" aria-pressed="' + (form.t === 'gasto') + '">Gasto</button><button data-a="tipo" data-v="ingreso" aria-pressed="' + (form.t === 'ingreso') + '">Ingreso</button></div>') +
      '<form data-f="tx">' + monto(form.m) + (form.d ? '' : '<div class="chips" role="group" aria-label="Categoría">' + Object.keys(cats).map(function(c){ return '<button type="button" data-a="cat" data-v="' + c + '" aria-pressed="' + (form.c === c) + '"><span>' + cats[c][0] + '</span>' + cats[c][1] + '</button>'; }).join('') + '</div>') +
      '<label class="c">Nota (opcional)<input class="in" name="n" maxlength="60" autocomplete="off" value="' + esc(form.n) + '"></label><label class="c">Fecha<input class="in" name="f" type="date" max="' + hoyISO() + '" value="' + form.f + '"></label>' + FIN + '</form>' + (form.id ? '<button class="btn rojo" data-a="borrarTx">Borrar movimiento</button>' : ''));
  }
  function guardaCampos(){ var f = $('form', hoja); if (f) { form.m = numero(f.m.value); form.n = f.n.value; form.f = f.f.value; } }
  function hojaAhorro(signo, x){
    form = Object.assign({t:'ahorro', f:hoyISO()}, x || {}, {signo:signo});
    abrirHoja(signo > 0 ? 'Guardar en el granero' : 'Sacar del granero', '<form data-f="ahorro">' + monto(Math.abs(form.m || 0)) + (signo < 0 ? '<p class="suave">¿Es para la meta o para una emergencia? Si sí, para eso lo guardaste.</p>' : '') + FIN + '</form>' + (form.id ? '<button class="btn rojo" data-a="borrarTx">Borrar movimiento</button>' : ''));
  }
  function hojaDeuda(k){
    form = Object.assign({}, E.deudas.find(function(d){ return d.id === k; }) || {});
    abrirHoja(form.id ? 'Editar deuda' : 'Agregar deuda', '<form data-f="deuda"><label class="c">¿A quién le debes?<input class="in" name="n" maxlength="40" autocomplete="off" placeholder="Ej.: tarjeta, tienda, un familiar" value="' + esc(form.n) + '"></label><label class="c">¿Cuánto debes hoy?<input class="in" name="s" inputmode="decimal" autocomplete="off" value="' + paraCampo(form.id ? saldo(form) : 0) + '"></label><label class="c">¿Cuánto pagas al mes? (opcional)<input class="in" name="q" inputmode="decimal" autocomplete="off" value="' + paraCampo(form.cuota) + '"></label>' + FIN + '</form>' + (form.id ? '<button class="btn rojo" data-a="borrarDeuda">Borrar deuda</button>' : ''));
  }
  function hojaLimites(){
    abrirHoja('Límites por mes', '<p class="suave">Empieza con una o dos categorías. Deja vacías las demás.</p><form data-f="limites">' + Object.keys(C.GASTOS).map(function(c){ return '<label class="c">' + C.GASTOS[c][0] + ' ' + C.GASTOS[c][1] + '<input class="in" name="' + c + '" inputmode="decimal" autocomplete="off" value="' + paraCampo(E.limites[c]) + '"></label>'; }).join('') + FIN + '</form>');
  }
  function confirmar(titulo, texto, boton, accion){ form = {accion:accion}; abrirHoja(titulo, '<p>' + texto + '</p><button class="btn rojo" data-a="confirmado">' + boton + '</button><button class="btn sec" data-a="cerrar">Cancelar</button>'); }
  function listo(t){ guardar(); hoja.close(); pintar(); decir(t); }

  /* ---------- ações ---------- */
  var ACC = {
    puerta:function(v){ puerta(v); }, responder:responder,
    compartido:function(){ E.comp = (E.comp || []).concat(hoyISO()); guardar(); setTimeout(pintar, 400); },   // conta o toque; o WhatsApp não avisa se a pessoa enviou
    revisar:async function(_, b){ b.disabled = true; var antes = acc.length; try { await abrir(); decir(acc.length > antes ? '¡Listo! Tu acceso está activo.' : 'Aún no aparece. Espera unos minutos y prueba otra vez.'); } catch(e){ decir(e.claro ? e.message : 'Intenta de nuevo en un momento.'); } b.disabled = false; },
    verClave:function(_, b){ var i = b.previousElementSibling, ver = i.type === 'password'; i.type = ver ? 'text' : 'password'; b.textContent = ver ? 'Ocultar' : 'Mostrar'; },
    testAtras:function(){ test.i--; pintarTest(); }, testSalir:function(){ test = null; pintar(); },
    diag:function(){ empezarTest('diag'); }, talentos:function(){ empezarTest('talentos'); },
    ir:ir, dia:function(k){ ir('dia/' + k); }, cerrar:function(){ hoja.close(); },
    mes:function(v){ var d = fecha(mesVer); d.setMonth(d.getMonth() + (+v)); mesVer = iso(d).slice(0,7); pintar(); },
    nuevo:function(){ hojaTx(); }, nuevoIngreso:function(){ hojaTx({t:'ingreso', c:'salario'}); },
    venta:function(){ hojaTx({t:'ingreso', c:'extra', n:nombreIdea(C.IDEAS.find(function(i){ return i.id === arg; }))}); },
    editar:function(k){ hojaTx(E.tx.find(function(x){ return x.id === k; })); },
    tipo:function(v){ guardaCampos(); if (form.t !== v) { form.t = v; form.c = ''; } pintarTx(); },
    cat:function(v){ form.c = v; hoja.querySelectorAll('[data-a=cat]').forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.v === v); }); },
    borrarTx:function(){ var k = form.id; E.tx = E.tx.filter(function(x){ return x.id !== k; }); listo('Movimiento borrado'); },
    ahorrar:function(v){ hojaAhorro(+v); }, limites:hojaLimites, deuda:hojaDeuda,
    borrarDeuda:function(){ var k = form.id; E.deudas = E.deudas.filter(function(d){ return d.id !== k; }); listo('Deuda borrada'); },
    pagar:function(k){ var d = E.deudas.find(function(x){ return x.id === k; }); hojaTx({t:'gasto', c:'deudas', n:'Pago: ' + d.n, d:k, m:Math.min(d.cuota || 0, saldo(d))}); },
    meta:function(){ abrirHoja('Tu meta', '<form data-f="meta"><label class="c">¿Para qué quieres guardar?<input class="in" name="n" maxlength="40" autocomplete="off" placeholder="Ej.: fondo de emergencia" value="' + esc(E.meta ? E.meta.n : '') + '"></label>' + monto(E.meta ? E.meta.m : 0, '¿Cuánto quieres juntar? (' + E.moneda + ')') + FIN + '</form>'); },
    tarea:function(v){ if (v === 'limites') hojaLimites(); else if (v === 'talentos') empezarTest('talentos'); else ir(v); },
    hecho:function(k){ E.hechos[k] = hoyISO(); guardar(); decir(nHechos() === 21 ? '¡Completaste los 21 días!' : 'Día completado. Un paso más.'); ir('hoy'); },
    copiar:async function(q){ try { await navigator.clipboard.writeText(C.IDEAS.find(function(i){ return i.id === arg; })[q || 'msg']); decir('Texto copiado'); } catch(e){ decir('Mantén presionado el texto para copiarlo'); } },
    cambiarClave:function(){ abrirHoja('Cambiar contraseña', '<form data-f="clave" novalidate>' + campoClave('clave','new-password','Contraseña nueva (mínimo 8 caracteres)') + FIN + '</form>'); },
    instalar:function(){ instalar.prompt(); instalar = null; pintar(); },
    exportar:function(){
      // apóstrofo evita que uma nota iniciada em = + - @ vire fórmula na planilha
      var q = function(s){ s = String(s); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
      var csv = '\ufeffFecha;Tipo;Categoría;Nota;Monto;Moneda\r\n' + E.tx.slice().sort(function(a, b){ return a.f.localeCompare(b.f); }).map(function(x){ return [x.f, x.t, q((C.GASTOS[x.c] || C.INGRESOS[x.c] || ['','Granero'])[1]), q(x.n || ''), String(x.m).replace('.', ','), E.moneda].join(';'); }).join('\r\n');
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], {type:'text/csv'})); a.download = 'mi-granero-' + hoyISO() + '.csv'; a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); }, 1000);
    },
    salir:async function(){ try { await A.salir(); } catch(e){ return decir(e.message); } U = E = null; acc = []; history.replaceState(null, '', location.pathname); puerta('entrar'); },
    borrar:function(){ confirmar('¿Borrar todos tus datos?', 'Se borran tus gastos, deudas, metas, diagnósticos y avance. Tu cuenta sigue activa. No se puede deshacer.', 'Sí, borrar todo', function(){ var n = E.nombre; E = nuevo(n); guardar(); history.replaceState(null, '', location.pathname); bienvenida(); }); },
    confirmado:function(){ var f = form.accion; hoja.close(); f(); }
  };
  Object.assign(ACC, MOD.ACC);
  document.addEventListener('click', function(e){
    if (e.target === hoja) return hoja.close();
    var b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
    ACC[b.dataset.a](b.dataset.v, b);
  });
  document.addEventListener('change', function(e){
    if ('inv' in e.target.dataset) { E.invertir = E.invertir || {}; if (e.target.checked) E.invertir[e.target.dataset.inv] = 1; else delete E.invertir[e.target.dataset.inv]; return guardar(); }
    if (!('paso' in e.target.dataset)) return;
    var p = E.ideas[arg] || (E.ideas[arg] = {});
    if (e.target.checked) p[e.target.dataset.paso] = 1; else delete p[e.target.dataset.paso];
    guardar(); $('#avance').textContent = avance(C.IDEAS.find(function(i){ return i.id === arg; }));
  });
  document.addEventListener('input', function(e){ if ('calc' in e.target.dataset) calcular(); });

  /* ---------- envio de formulários ---------- */
  function acceso(f, conEmail, nueva){
    var r = {clave:f.clave ? f.clave.value : ''};
    if (conEmail) { r.email = f.email.value.trim().toLowerCase(); if (!/^\S+@\S+\.\S+$/.test(r.email)) throw claro('Escribe un correo válido, como nombre@correo.com.'); }
    if (nueva && r.clave.length < 8) throw claro('La contraseña necesita al menos 8 caracteres.');
    return r;
  }
  function claro(m){ var e = new Error(m); e.claro = true; return e; }
  function exigir(ok, m){ if (!ok) throw claro(m); }
  var ENV = {
    nada:function(){},
    crear:async function(f){
      var n = f.nombre.value.trim(); exigir(n, 'Escribe tu nombre.');
      var r = acceso(f, true, true); U = await A.crear(n, r.email, r.clave);
      if (!U) return puerta('entrar', 'Te enviamos un correo a ' + r.email + '. Ábrelo para confirmar tu cuenta y después entra aquí.');
      await abrir();
    },
    entrar:async function(f){ var r = acceso(f, true); exigir(r.clave, 'Escribe tu contraseña.'); U = await A.entrar(r.email, r.clave); await abrir(); },
    recuperar:async function(f){ var r = acceso(f, true); await A.recuperar(r.email); puerta('entrar', 'Si ese correo tiene una cuenta, te llegará un enlace. Ábrelo en este mismo navegador.'); },
    nueva:async function(f){ await A.nuevaClave(acceso(f, false, true).clave); await abrir(); decir('Contraseña guardada'); },
    clave:async function(f){ await A.nuevaClave(acceso(f, false, true).clave); hoja.close(); decir('Contraseña cambiada'); },
    pais:function(f){ E.pais = f.pais.value; E.moneda = C.PAISES[E.pais][1]; guardar(); empezarTest('diag'); },
    perfil:function(f){ var n = f.nombre.value.trim(); exigir(n, 'Escribe tu nombre.'); E.nombre = n; E.pais = f.pais.value; E.moneda = C.PAISES[E.pais][1]; guardar(); pintar(); decir('Cambios guardados'); },
    tx:function(){
      guardaCampos(); exigir(form.m > 0, 'Escribe el monto.'); exigir(form.c, 'Elige una categoría.'); exigir(form.f && form.f <= hoyISO(), 'Elige una fecha de hoy o anterior.');
      var x = {id:form.id || id(), t:form.t, m:form.m, c:form.c, n:form.n.trim(), f:form.f}; if (form.d) x.d = form.d;
      E.tx = E.tx.filter(function(y){ return y.id !== x.id; }).concat(x);
      mesVer = x.f.slice(0,7);
      var d = x.d && E.deudas.find(function(y){ return y.id === x.d; });
      listo(d && !saldo(d) ? '¡Deuda pagada! Una carga menos.' : x.t === 'gasto' ? 'Gasto anotado' : 'Ingreso anotado');
    },
    ahorro:function(f){
      var m = numero(f.m.value); exigir(m > 0, 'Escribe el monto.');
      var previo = form.id ? form.m : 0; exigir(granero() - previo + m * form.signo >= 0, 'No hay tanto en tu granero.');
      var x = {id:form.id || id(), t:'ahorro', m:m * form.signo, c:'', n:form.n || '', f:form.f};
      E.tx = E.tx.filter(function(y){ return y.id !== x.id; }).concat(x);
      listo(form.signo > 0 ? 'Tu granero creció' : 'Retiro anotado');
    },
    deuda:function(f){
      var n = f.n.value.trim(), s = numero(f.s.value); exigir(n, 'Escribe a quién le debes.'); exigir(s > 0 || form.id, 'Escribe cuánto debes.');
      if (form.id) { var d = E.deudas.find(function(x){ return x.id === form.id; }); d.saldo = Math.round((d.saldo + s - saldo(d)) * 100) / 100; d.n = n; d.cuota = numero(f.q.value); }
      else E.deudas.push({id:id(), n:n, saldo:s, cuota:numero(f.q.value)});
      listo('Deuda guardada');
    },
    limites:function(f){ E.limites = {}; Object.keys(C.GASTOS).forEach(function(c){ var v = numero(f.elements[c].value); if (v) E.limites[c] = v; }); listo('Límites guardados'); },
    meta:function(f){ var n = f.n.value.trim(), m = numero(f.m.value); exigir(n, 'Ponle un nombre a tu meta.'); exigir(m > 0, 'Escribe cuánto quieres juntar.'); E.meta = {n:n, m:m}; listo('Meta guardada'); }
  };
  Object.assign(ENV, MOD.ENV);
  document.addEventListener('submit', async function(e){
    var f = e.target; e.preventDefault();
    var b = $('.btn', f), er = $('.err', f); if (er) er.textContent = ''; if (b) b.disabled = true;
    try { await ENV[f.dataset.f](f); }
    catch(x){ if (!x.claro) console.error(x); if (er) er.textContent = x.claro ? x.message : 'Algo falló. Intenta de nuevo.'; }
    if (b) b.disabled = false;
  });

  window.addEventListener('beforeinstallprompt', function(e){ e.preventDefault(); instalar = e; if (E && ruta === 'perfil' && !test) pintar(); });
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) navigator.serviceWorker.register('sw.js').catch(function(){});

  (async function(){
    var recuperar = new URLSearchParams(location.search).get('recuperar') === '1';
    try {
      U = await A.iniciar();
      if (recuperar) { history.replaceState(null, '', location.pathname); return U ? puerta('nueva') : puerta('recuperar', 'El enlace venció o se abrió en otro navegador. Pide uno nuevo.'); }
      if (!U) return puerta('crear');
      await abrir();
    } catch(e){
      if (!e.claro) console.error(e);
      raiz.innerHTML = '<div class="foco"><h1>No pudimos abrir tu granero</h1><p>' + esc(e.claro ? e.message : 'Intenta de nuevo en un momento.') + '</p><button class="btn" onclick="location.reload()">Intentar de nuevo</button></div>';
    }
  })();
})();
