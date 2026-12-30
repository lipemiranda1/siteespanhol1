// Recebe os avisos de compra da Hotmart (webhook 2.0.0) e libera ou corta o acesso.
// Precisa do segredo HOTMART_HOTTOK e da opção "Verify JWT" DESLIGADA.
const PRODUCTOS: Record<string, string> = {
  '5123919': 'granero', // Los 7 Pilares de la Riqueza Según Salomón
  '5123853': 'oracion', // La Oración como Puente hacia lo Divino
  '5126335': 'paz',     // La paz de Dios
  '9508966': 'biblia',  // La Biblia en 1 Año
};
const LIBERA = ['PURCHASE_APPROVED', 'PURCHASE_COMPLETE'];
const CORTA = ['PURCHASE_REFUNDED', 'PURCHASE_CHARGEBACK', 'PURCHASE_CANCELED'];

const responder = (status: number, msg: string) => new Response(msg, { status });

function igual(a: string, b: string) {
  let dif = a.length ^ b.length;
  for (let i = 0; i < a.length; i++) dif |= a.charCodeAt(i) ^ (b.charCodeAt(i % b.length) || 0);
  return dif === 0;
}

function claveServidor() {
  const vieja = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (vieja) return vieja;
  return JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') || '{}').default || '';
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return responder(405, 'solo POST');
  const hottok = (Deno.env.get('HOTMART_HOTTOK') || '').trim();
  if (!hottok) return responder(500, 'falta HOTMART_HOTTOK');
  if (!igual(req.headers.get('x-hotmart-hottok') || '', hottok)) return responder(401, 'hottok invalido');

  // deno-lint-ignore no-explicit-any
  let a: any;
  try { a = await req.json(); } catch { return responder(400, 'json invalido'); }

  const modulo = PRODUCTOS[String(a?.data?.product?.id)];
  const libera = LIBERA.includes(a?.event);
  // Responde 200 para a Hotmart não reenviar o que não interessa (outros produtos, boleto gerado, teste).
  if (!modulo || (!libera && !CORTA.includes(a?.event))) return responder(200, 'ignorado');

  const transaccion = a.data?.purchase?.transaction;
  const email = a.data?.buyer?.email;
  const fecha = new Date(Number(a.creation_date));
  if (!transaccion || !email || isNaN(fecha.getTime())) return responder(400, 'faltan datos');

  const clave = claveServidor();
  const cab: Record<string, string> = { apikey: clave, 'content-type': 'application/json' };
  if (clave.startsWith('eyJ')) cab.authorization = 'Bearer ' + clave;
  const r = await fetch(Deno.env.get('SUPABASE_URL') + '/rest/v1/rpc/registrar_compra', {
    method: 'POST',
    headers: cab,
    body: JSON.stringify({
      p_transaccion: transaccion, p_email: email, p_modulo: modulo,
      p_activa: libera, p_evento: a.event, p_evento_en: fecha.toISOString(),
    }),
  });
  if (!r.ok) { console.error('registrar_compra', r.status, await r.text()); return responder(500, 'no se pudo guardar'); }
  return responder(200, 'ok');
});
