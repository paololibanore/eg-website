/**
 * Worker del sito su Cloudflare. Serve i file statici di dist/ e riceve il modulo di prenotazione
 * su POST /api/prenota: controlla i campi e l'antispam (campo trappola + Turnstile), invia la richiesta
 * via email a MAIL_TO con Brevo, con "Rispondi" verso l'ospite.
 *
 * Il modulo funziona in due modi:
 * - con JavaScript (BookPage.astro) la pagina invia con fetch e riceve JSON: in caso di errore
 *   l'ospite resta sul modulo con i dati compilati;
 * - senza JavaScript è un normale invio, e il Worker reindirizza alla pagina di grazie o al modulo.
 */

const THANKS = { it: '/prenota/grazie/', en: '/en/book/thanks/' };
const FORM = { it: '/prenota/', en: '/en/book/' };
const MAX_LEN = 4000;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/prenota' || url.pathname === '/api/prenota/') {
      if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
      return prenota(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};

async function prenota(request, env) {
  const wantsJson = (request.headers.get('Accept') ?? '').includes('application/json');
  let data;
  try {
    data = await request.formData();
  } catch {
    return reply(wantsJson, 'it', 400, 'formato');
  }
  const get = (k) => String(data.get(k) ?? '').trim().slice(0, MAX_LEN);
  const lang = get('lingua') === 'en' ? 'en' : 'it';

  // Campo trappola compilato: è un bot. Si risponde come se fosse andato tutto bene.
  if (get('bot-field')) return reply(wantsJson, lang, 200);

  const f = {
    appartamento: get('appartamento'),
    arrivo: get('arrivo'),
    partenza: get('partenza'),
    ospiti: get('ospiti'),
    nome: get('nome'),
    email: get('email'),
    telefono: get('telefono'),
    messaggio: get('messaggio'),
    privacy: get('privacy'),
  };
  const date = /^\d{4}-\d{2}-\d{2}$/;
  const valido =
    date.test(f.arrivo) && date.test(f.partenza) && f.partenza > f.arrivo &&
    /^\d{1,2}$/.test(f.ospiti) && Number(f.ospiti) >= 1 &&
    f.nome && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email) && f.privacy;
  if (!valido) return reply(wantsJson, lang, 400, 'campi');

  if (env.TURNSTILE_SECRET) {
    const ok = await turnstile(env.TURNSTILE_SECRET, get('cf-turnstile-response'), request.headers.get('CF-Connecting-IP'));
    if (!ok) return reply(wantsJson, lang, 403, 'antispam');
  }

  if (!env.BREVO_API_KEY) {
    console.error('BREVO_API_KEY non impostata: la richiesta non è stata inviata');
    return reply(wantsJson, lang, 500, 'invio');
  }
  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': env.BREVO_API_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      sender: { email: env.MAIL_FROM, name: env.MAIL_FROM_NAME || 'EasyGuest' },
      to: [{ email: env.MAIL_TO }],
      replyTo: { email: f.email, name: f.nome },
      subject: `Richiesta di prenotazione: ${f.appartamento || 'appartamento da consigliare'}, ${data_it(f.arrivo)} → ${data_it(f.partenza)}`,
      textContent: testo(f, lang),
    }),
  });
  if (!res.ok) {
    console.error('Brevo ha rifiutato l’invio', res.status, await res.text());
    return reply(wantsJson, lang, 502, 'invio');
  }
  return reply(wantsJson, lang, 200);
}

async function turnstile(secret, token, ip) {
  if (!token) return false;
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    const j = await r.json();
    return j.success === true;
  } catch {
    return false;
  }
}

const data_it = (d) => (d ? d.split('-').reverse().join('/') : '');

function testo(f, lang) {
  return [
    'Nuova richiesta di prenotazione dal sito.',
    '',
    `Appartamento: ${f.appartamento || 'non ancora scelto, da consigliare'}`,
    `Arrivo: ${data_it(f.arrivo)}`,
    `Partenza: ${data_it(f.partenza)}`,
    `Ospiti: ${f.ospiti}`,
    '',
    `Nome: ${f.nome}`,
    `Email: ${f.email}`,
    `Telefono: ${f.telefono || '-'}`,
    `Lingua del modulo: ${lang === 'en' ? 'inglese' : 'italiano'}`,
    '',
    'Messaggio:',
    f.messaggio || '-',
    '',
    'Consenso privacy: sì',
    '',
    'Per rispondere all’ospite basta usare "Rispondi".',
  ].join('\n');
}

function reply(wantsJson, lang, status, errore) {
  if (wantsJson) {
    return Response.json(errore ? { ok: false, errore } : { ok: true, redirect: THANKS[lang] }, { status });
  }
  const to = errore ? `${FORM[lang]}?errore=${errore}` : THANKS[lang];
  return new Response(null, { status: 303, headers: { Location: to } });
}
