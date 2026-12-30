/* Rede primeiro (sempre a versão nova); sem internet, usa a cópia guardada. */
var CACHE = 'granero-v5';
var BIBLIA = 'biblia-v1';   // texto bíblico: não muda, então usa primeiro a cópia. Se corrigir o texto, suba a versão aqui e em biblia.js (guarda)
var ARCHIVOS = ['./index.html','./app.css','./app.js','./almacen.js','./contenido.js','./videos.js','./modulos.js','./biblia.js','./config.js','./manifest.webmanifest','./icono-192.png'];
self.addEventListener('install', function(e){ e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ARCHIVOS); })); self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return (k.indexOf('granero-') === 0 && k !== CACHE) || (k.indexOf('biblia-') === 0 && k !== BIBLIA); }).map(function(k){ return caches.delete(k); })); }));
  self.clients.claim();
});
self.addEventListener('fetch', function(e){
  var u = new URL(e.request.url);
  var propio = u.origin === location.origin, libreria = u.host === 'cdn.jsdelivr.net';
  if (e.request.method !== 'GET' || (!propio && !libreria)) return;   // nunca guarda respostas do Supabase
  if (propio && u.pathname.indexOf('/biblia/') >= 0) {
    return e.respondWith(caches.open(BIBLIA).then(function(c){ return c.match(e.request).then(function(r){
      return r || fetch(e.request).then(function(n){ if (n.ok) c.put(e.request, n.clone()); return n; });
    }); }));
  }
  e.respondWith(fetch(e.request).then(function(r){
    if ((r.ok || r.type === 'opaque') && !u.search) { var copia = r.clone(); caches.open(CACHE).then(function(c){ c.put(e.request, copia); }); }
    return r;
  }).catch(function(){
    return caches.match(e.request, {ignoreSearch:true}).then(function(r){
      return r || (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error());
    });
  }));
});
