/* =====================================================================
   CONFIGURAÇÃO ÚNICA — quiz.html e ventas.html leem tudo daqui.
   Mude preço, oferta, pixel e depoimentos SÓ neste arquivo.
   ===================================================================== */
window.SALOMON = {

  PIXEL_ID: '1618738956005652',

  // Link base do checkout Hotmart (sem cupom, sem off=)
  CHECKOUT: 'https://pay.hotmart.com/S98233760N?checkoutMode=10',

  // DUAS ofertas na Hotmart (Produto > Ofertas). Cole o código do "off=" de cada uma.
  // O preço aqui TEM que ser igual ao preço da oferta na Hotmart.
  // Enquanto "offer" estiver vazio, o checkout cobra a oferta padrão do produto.
  // QUIZ = preço padrão do produto na Hotmart (US$ 9,97), por isso offer vazio.
  // REGULAR = só âncora riscada ("precio regular") e preço inicial da animação do quiz. A venda é sempre QUIZ (US$ 9,97).
  REGULAR: { price: 19.97, offer: '' },   // não é cobrado em lugar nenhum
  QUIZ:    { price: 9.97,  offer: '' },   // preço desbloqueado por quem termina o quiz

  ANCHOR: 67,                             // soma dos valores da pilha de oferta

  // ----- Só para ventas-b.html (variação com 2 planos + popup "Oferta Relámpago") -----
  // BASICO = só a guia principal, sem plano de 21 dias e sem bônus.
  //   Crie na Hotmart uma oferta com ESTE preço e cole o código do off= aqui.
  //   Com offer vazio, o plano básico fica ESCONDIDO (senão o checkout cobraria o preço cheio).
  BASICO: { price: 4.97, offer: '' },
  // CUPON = cupom de desconto da Hotmart (Ferramentas > Cupons) aplicado ao plano completo no popup.
  //   "pct" TEM que ser igual ao % do cupom na Hotmart. Com code vazio, o popup fica desligado.
  CUPON: { code: '', pct: 20 },

  // Para onde o botão do resultado do quiz leva:
  //   'checkout' = direto para a Hotmart   'ventas' = página de vendas
  //   'ab'       = metade para cada (a versão vai no src da Hotmart: "|chk" ou "|vta")
  // Com verba pequena (até ~R$ 100/dia), use 'checkout'. Passe para 'ab' quando tiver verba para comparar.
  RESULT_CTA: 'checkout',

  WEBHOOK_URL: 'https://script.google.com/macros/s/AKfycbytCSNdRMHA65XF8mzOd7s1CMTrtToff2TqaKoOLDqlLHwW119BXbbTekfArn9S08sLug/exec',

  /* DEPOIMENTOS — só de compradores REAIS, com autorização.
     Cada item: { texto:'...', nombre:'María G.', pais:'México', img:'depoimentos/maria.jpg' }
     "img" é opcional (print do WhatsApp). Com a lista vazia, as seções de depoimento
     ficam escondidas no quiz e na página de vendas. */
  TESTIMONIOS: [
  ]
};

/* ---------- funções compartilhadas (não precisa mexer) ---------- */
(function(S){
  var KEY = 'salomon_unlock';
  S.fmt = function(v){ return 'US$ ' + v.toFixed(2).replace('.', ','); };

  // quem terminou o quiz fica com o preço desbloqueado neste aparelho
  S.setUnlocked = function(){ try { localStorage.setItem(KEY, '1'); } catch(e){} };
  S.isUnlocked = function(qs){
    if (qs && qs.get('d') === '1') { S.setUnlocked(); return true; }
    try { return localStorage.getItem(KEY) === '1'; } catch(e){ return false; }
  };
  S.tier = function(unlocked){ return unlocked ? S.QUIZ : S.REGULAR; };

  // monta o link da Hotmart repassando oferta, e-mail e origem do anúncio
  S.checkoutUrl = function(opts){
    var qs = opts.qs, url = new URL(S.CHECKOUT);
    var t = opts.plan === 'basico' ? S.BASICO : S.tier(opts.unlocked);
    if (t.offer) url.searchParams.set('off', t.offer);
    if (opts.coupon) url.searchParams.set('offDiscount', opts.coupon);   // cupom Hotmart
    ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(function(k){
      if (qs.get(k)) url.searchParams.set(k, qs.get(k));
    });
    var src = [qs.get('utm_campaign'), qs.get('utm_content'), opts.variant].filter(Boolean).join('|');
    if (src) url.searchParams.set('src', src);
    if (opts.email) url.searchParams.set('email', opts.email);
    return url.toString();
  };

  /* ---------- preço aproximado na moeda do visitante ----------
     O país vem do fuso horário do aparelho (reserva: idioma do navegador, ex. es-MX).
     Teste qualquer país com ?pais=MX, ?pais=CO etc.
     A cotação é a do dia (open.er-api.com), guardada por 12h no aparelho.
     Se a cotação não carregar, ou o país não estiver na lista (EUA, Equador, Panamá,
     El Salvador, Porto Rico, Venezuela...), a página mostra só o preço em dólar. */
  var PAISES = {
    MX:['México','MXN'], CO:['Colombia','COP'], PE:['Perú','PEN'], CL:['Chile','CLP'],
    AR:['Argentina','ARS'], BO:['Bolivia','BOB'], PY:['Paraguay','PYG'], UY:['Uruguay','UYU'],
    GT:['Guatemala','GTQ'], HN:['Honduras','HNL'], NI:['Nicaragua','NIO'], CR:['Costa Rica','CRC'],
    DO:['República Dominicana','DOP'], ES:['España','EUR']
  };
  var FUSOS = {
    'America/Mexico_City':'MX','America/Cancun':'MX','America/Merida':'MX','America/Monterrey':'MX',
    'America/Matamoros':'MX','America/Chihuahua':'MX','America/Ciudad_Juarez':'MX','America/Ojinaga':'MX',
    'America/Mazatlan':'MX','America/Bahia_Banderas':'MX','America/Hermosillo':'MX','America/Tijuana':'MX',
    'America/Bogota':'CO','America/Lima':'PE','America/Santiago':'CL','America/Punta_Arenas':'CL',
    'Pacific/Easter':'CL','America/Buenos_Aires':'AR','America/La_Paz':'BO','America/Asuncion':'PY',
    'America/Montevideo':'UY','America/Guatemala':'GT','America/Tegucigalpa':'HN','America/Managua':'NI',
    'America/Costa_Rica':'CR','America/Santo_Domingo':'DO','Europe/Madrid':'ES','Atlantic/Canary':'ES',
    'Africa/Ceuta':'ES','America/Guayaquil':'EC','America/El_Salvador':'SV','America/Panama':'PA',
    'America/Caracas':'VE','America/Puerto_Rico':'PR'
  };
  var SEM_DECIMAIS = { CLP:1, COP:1, PYG:1, ARS:1, CRC:1 };
  var FX_KEY = 'salomon_fx';
  // A Hotmart converte com câmbio ~6% acima do mercado (conferido em 15/12/2026: MX e CO batem com 1.06).
  var HOTMART_SPREAD = 1.06;
  // Imposto que a Hotmart SOMA no checkout (México mostra "IVA incluido"). Conferir outros países no checkout.
  var IVA = { MX: 0.16 };

  S.pais = function(){
    var forced = (new URLSearchParams(location.search).get('pais') || '').toUpperCase();
    if (forced) return forced;
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch(e){}
    if (FUSOS[tz]) return FUSOS[tz];
    if (tz.indexOf('America/Argentina/') === 0) return 'AR';
    // outro fuso das Américas (EUA, Canadá, Brasil...): não arrisca pelo idioma
    if (tz.indexOf('America/') === 0 || tz.indexOf('US/') === 0) return 'OUTRO';
    var langs = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < langs.length; i++) {
      var m = /^es-([a-z]{2})$/i.exec(langs[i] || '');
      if (m && PAISES[m[1].toUpperCase()]) return m[1].toUpperCase();
    }
    return '';
  };

  S.dinero = function(v, cc, cur){
    var d = (SEM_DECIMAIS[cur] || v >= 1000) ? 0 : 2, s;
    try {
      s = new Intl.NumberFormat('es-' + cc, { style:'currency', currency:cur, currencyDisplay:'narrowSymbol',
        minimumFractionDigits:d, maximumFractionDigits:d }).format(v);
    } catch(e) { s = cur + ' ' + v.toFixed(d); }
    return s.indexOf('$') >= 0 ? s + ' ' + cur : s;   // "$198,52 MXN" para não confundir com dólar
  };

  function cotacao(cur, cb){
    try {
      var c = JSON.parse(localStorage.getItem(FX_KEY) || 'null');
      if (c && c.r && c.r[cur] && Date.now() - c.t < 12 * 3600e3) return cb(c.r[cur]);
    } catch(e){}
    if (!window.fetch) return;
    fetch('https://open.er-api.com/v6/latest/USD').then(function(r){ return r.json(); }).then(function(j){
      if (!j || !j.rates || !j.rates[cur]) return;
      try { localStorage.setItem(FX_KEY, JSON.stringify({ t: Date.now(), r: j.rates })); } catch(e){}
      cb(j.rates[cur]);
    }).catch(function(){});
  }

  /* Preenche o que a página marcou:
       [data-usd="9.97"]  -> valor convertido (ex. "$198,52 MXN")
       .js-loc-country    -> nome do país      .js-loc-flag -> bandeira
       .js-loc            -> blocos que só aparecem quando há preço local  */
  /* Meios de pagamento sem cartão que a Hotmart oferece em cada país (ajuda da Hotmart, dez/2026).
     Preenche .js-pay com o texto do país; sem país conhecido fica o texto genérico do HTML. */
  var PAGO_LOCAL = {
    MX: 'en efectivo en <b>OXXO</b> o por transferencia <b>SPEI</b>',
    CO: 'con <b>Nequi</b>, <b>PSE</b> o en efectivo en <b>Efecty</b>',
    PE: 'con <b>Yape</b> o en efectivo con <b>PagoEfectivo</b>'
  };
  S.pagoLocal = function(){
    var t = PAGO_LOCAL[S.pais()];
    if (!t) return;
    document.querySelectorAll('.js-pay').forEach(function(el){ el.innerHTML = t; });
  };

  S.localizar = function(){
    var cc = S.pais(), p = PAISES[cc];
    S.pagoLocal();
    if (!p) return;
    cotacao(p[1], function(rate){
      var iva = IVA[cc] || 0;
      rate = rate * HOTMART_SPREAD * (1 + iva);   // mesmo total que a pessoa verá no checkout
      S.local = { pais: cc, nombre: p[0], moneda: p[1], tasa: rate, iva: iva };
      var flag = String.fromCodePoint(127397 + cc.charCodeAt(0), 127397 + cc.charCodeAt(1));
      document.querySelectorAll('[data-usd]').forEach(function(el){
        el.textContent = S.dinero(parseFloat(el.getAttribute('data-usd')) * rate, cc, p[1]);
      });
      if (iva) document.querySelectorAll('.js-loc-price').forEach(function(el){ el.textContent += ' (IVA incl.)'; });
      document.querySelectorAll('.js-loc-country').forEach(function(el){ el.textContent = p[0]; });
      document.querySelectorAll('.js-loc-flag').forEach(function(el){ el.textContent = flag; });
      document.querySelectorAll('.js-loc').forEach(function(el){ el.hidden = false; });
    });
  };

  // escapa texto dos depoimentos antes de pôr no HTML
  var esc = function(s){ return String(s || '').replace(/[&<>"']/g, function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };
  S.renderTestimonios = function(container, section){
    if (!container) return;
    if (!S.TESTIMONIOS.length) { if (section) section.hidden = true; return; }
    container.innerHTML = S.TESTIMONIOS.map(function(t){
      return '<figure class="t">' +
        (t.img ? '<img src="' + esc(t.img) + '" alt="Mensaje de ' + esc(t.nombre) + '" loading="lazy">' : '') +
        (t.texto ? '<blockquote>“' + esc(t.texto) + '”</blockquote>' : '') +
        '<figcaption>' + esc(t.nombre) + (t.pais ? ' · ' + esc(t.pais) : '') + '</figcaption></figure>';
    }).join('');
    if (section) section.hidden = false;
  };
})(window.SALOMON);
