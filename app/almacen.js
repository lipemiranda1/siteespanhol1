/* LOGIN + DADOS. Mesma interface nos dois modos (nuvem e teste). */
(function(){
  var cfg = window.APP_CONFIG || {};
  var NUBE = !!(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY);
  var sb = null, usuario = null, timer = null, pendiente = null;

  function leer(k, def){ try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch(e){ return def; } }
  function poner(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch(e){ return false; } }
  function quitar(k){ try { localStorage.removeItem(k); } catch(e){} }
  function kDatos(){ return 'granero_datos_' + usuario.id; }
  function falla(msg){ var e = new Error(msg); e.claro = true; return e; }

  /* ---------- modo de teste ---------- */
  function hex(buf){ return Array.from(new Uint8Array(buf)).map(function(b){ return b.toString(16).padStart(2,'0'); }).join(''); }
  async function derivar(clave, sal){
    if (!window.crypto || !crypto.subtle) throw falla('Abre la app con https para poder crear tu cuenta.');
    var enc = new TextEncoder();
    var k = await crypto.subtle.importKey('raw', enc.encode(clave), 'PBKDF2', false, ['deriveBits']);
    return hex(await crypto.subtle.deriveBits({name:'PBKDF2', salt:enc.encode(sal), iterations:210000, hash:'SHA-256'}, k, 256));
  }
  var local = {
    iniciar: async function(){
      var id = leer('granero_sesion', null), us = leer('granero_usuarios', {});
      var mail = Object.keys(us).find(function(m){ return us[m].id === id; });
      return mail ? {id:id, email:mail, nombre:us[mail].nombre} : null;
    },
    crear: async function(nombre, email, clave){
      var us = leer('granero_usuarios', {});
      if (us[email]) throw falla('Ya existe una cuenta con ese correo. Entra con tu contraseña.');
      var sal = hex(crypto.getRandomValues(new Uint8Array(16)));
      us[email] = {id:hex(crypto.getRandomValues(new Uint8Array(8))), nombre:nombre, sal:sal, hash:await derivar(clave, sal)};
      if (!poner('granero_usuarios', us)) throw falla('Tu navegador no permite guardar datos. Sal del modo privado e intenta otra vez.');
      poner('granero_sesion', us[email].id);
      return {id:us[email].id, email:email, nombre:nombre};
    },
    entrar: async function(email, clave){
      var u = leer('granero_usuarios', {})[email];
      if (!u || await derivar(clave, u.sal) !== u.hash) throw falla('El correo o la contraseña no coinciden.');
      poner('granero_sesion', u.id);
      return {id:u.id, email:email, nombre:u.nombre};
    },
    salir: async function(){ quitar('granero_sesion'); },
    recuperar: async function(){ throw falla('En la versión de prueba no se envían correos de recuperación.'); },
    nuevaClave: async function(clave){
      var us = leer('granero_usuarios', {}), u = us[usuario.email];
      u.sal = hex(crypto.getRandomValues(new Uint8Array(16)));
      u.hash = await derivar(clave, u.sal);
      poner('granero_usuarios', us);
    }
  };

  /* ---------- nuvem (Supabase) ---------- */
  function traducir(e){
    if (e && e.claro) return e;
    var c = (e && e.code) || '', m = ((e && e.message) || '').toLowerCase();
    if (c === 'invalid_credentials' || m.indexOf('invalid login') >= 0) return falla('El correo o la contraseña no coinciden.');
    if (c === 'email_not_confirmed') return falla('Falta confirmar tu correo. Abre el mensaje que te enviamos.');
    if (c === 'user_already_exists') return falla('Ya existe una cuenta con ese correo. Entra con tu contraseña.');
    if (c === 'weak_password') return falla('Elige una contraseña más difícil de adivinar.');
    if (c === 'same_password') return falla('Elige una contraseña distinta a la anterior.');
    if (c === 'signup_disabled') return falla('El registro está cerrado por ahora.');
    if (c.indexOf('rate_limit') >= 0) return falla('Hubo muchos intentos. Espera unos minutos y prueba otra vez.');
    if (m.indexOf('fetch') >= 0) return falla('No hay conexión. Revisa tu internet e intenta de nuevo.');
    return falla('No pudimos completar esto. Intenta de nuevo en un momento.');
  }
  async function pedir(p){
    var r;
    try { r = await p; } catch(e){ throw traducir(e); }
    if (r.error) throw traducir(r.error);
    return r.data;
  }
  function dePerfil(u){ return u ? {id:u.id, email:u.email, nombre:(u.user_metadata || {}).nombre || ''} : null; }
  function cargarScript(src){
    return new Promise(function(ok, mal){
      var s = document.createElement('script');
      s.src = src; s.onload = ok; s.onerror = function(){ mal(falla('No hay conexión. Revisa tu internet y vuelve a abrir la app.')); };
      document.head.appendChild(s);
    });
  }
  function base(){ return location.origin + location.pathname; }
  var nube = {
    iniciar: async function(){
      await cargarScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2');
      sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {auth:{flowType:'pkce'}});
      var d = await pedir(sb.auth.getSession());
      return dePerfil(d.session && d.session.user);
    },
    crear: async function(nombre, email, clave){
      var d = await pedir(sb.auth.signUp({email:email, password:clave, options:{data:{nombre:nombre}, emailRedirectTo:base()}}));
      return d.session ? dePerfil(d.user) : null;       // null = falta confirmar o e-mail
    },
    entrar: async function(email, clave){ return dePerfil((await pedir(sb.auth.signInWithPassword({email:email, password:clave}))).user); },
    salir: async function(){ await pedir(sb.auth.signOut({scope:'local'})); },
    recuperar: async function(email){ await pedir(sb.auth.resetPasswordForEmail(email, {redirectTo:base() + '?recuperar=1'})); },
    nuevaClave: async function(clave){ await pedir(sb.auth.updateUser({password:clave})); }
  };

  var modo = NUBE ? nube : local;

  async function subir(){
    clearTimeout(timer); timer = null;
    if (!NUBE || !usuario || !pendiente) return true;
    var envio = pendiente, uid = usuario.id;
    try {
      await pedir(sb.from('datos_usuario').upsert({user_id:uid, datos:envio, updated_at:new Date().toISOString()}));
    } catch(e){ return false; }
    if (pendiente === envio) { pendiente = null; quitar('granero_sucio_' + uid); }
    return true;
  }
  window.addEventListener('online', subir);
  document.addEventListener('visibilitychange', function(){ if (document.hidden) subir(); });

  window.Almacen = {
    NUBE: NUBE,
    iniciar: async function(){ usuario = await modo.iniciar(); return usuario; },
    crear: async function(n, e, c){ usuario = await modo.crear(n, e, c); return usuario; },
    entrar: async function(e, c){ usuario = await modo.entrar(e, c); return usuario; },
    recuperar: function(e){ return modo.recuperar(e); },
    nuevaClave: function(c){ return modo.nuevaClave(c); },
    // módulos comprados: ['granero','oracion','paz','biblia']. Sem internet, vale a última resposta.
    accesos: async function(){
      if (!NUBE) return cfg.MODULOS || ['granero','oracion','paz','biblia'];
      var k = 'granero_acceso_' + usuario.id;
      try { var l = await pedir(sb.rpc('mis_accesos')); poner(k, l || []); return l || []; }
      catch(e){ var copia = leer(k, null); if (copia) return copia; throw e; }
    },
    salir: async function(){
      if (!await subir()) throw falla('Hay cambios sin guardar en la nube. Conéctate a internet antes de salir.');
      await modo.salir();
      quitar('granero_acceso_' + usuario.id);
      if (NUBE) quitar(kDatos());        // não deixa dados financeiros no aparelho
      usuario = null;
    },
    cargar: async function(){
      var copia = leer(kDatos(), null);
      if (!NUBE) return copia;
      if (copia && leer('granero_sucio_' + usuario.id, false)) { pendiente = copia; subir(); return copia; }
      try {
        var f = await pedir(sb.from('datos_usuario').select('datos').eq('user_id', usuario.id).maybeSingle());
        if (f) poner(kDatos(), f.datos);
        return f ? f.datos : null;
      } catch(e){ if (copia) return copia; throw e; }
    },
    guardar: function(datos){
      var ok = poner(kDatos(), datos);
      if (NUBE) {
        pendiente = JSON.parse(JSON.stringify(datos));
        poner('granero_sucio_' + usuario.id, true);
        clearTimeout(timer); timer = setTimeout(subir, 800);
      }
      return ok || NUBE;
    }
  };
})();
