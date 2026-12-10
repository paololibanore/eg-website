# Pubblicazione su Cloudflare

Il sito è pubblicato da **Cloudflare Workers**: a ogni commit su `main` Cloudflare esegue `npm run build` e pubblica `dist/`.
Lo stesso Worker riceve il modulo di prenotazione (`worker/index.js`) e lo inoltra via email con **Brevo**.
Configurazione in `wrangler.jsonc`.

Finché il dominio non punta a Cloudflare, Netlify resta acceso come prima: il passaggio non lascia mai il sito offline.

## Cosa sta dove

| Cosa | Dove |
|---|---|
| Build e pubblicazione | Cloudflare → Workers & Pages → `eg-website` |
| Modulo di prenotazione | `worker/index.js` → API di Brevo → email a `MAIL_TO` (in `wrangler.jsonc`) |
| Antispam del modulo | campo trappola + Turnstile (Cloudflare → Turnstile) |
| Login del pannello | Worker `sveltia-cms-auth` + OAuth App su GitHub, indirizzo in `public/admin/config.yml` (`base_url`) |
| Indicizzazione | `src/lib/site.ts`: sbloccata solo con `SITE_LIVE=true` nella build di `main` |
| Redirect dal vecchio sito | `public/_redirects` |

## 1. Brevo (invio delle email)

1. Creare l'account Brevo di EasyGuest (piano gratuito: 300 email al giorno).
2. **Senders, Domains & Dedicated IPs → Domains**: aggiungere `easyguest.it`. Brevo indica i record DNS da creare
   (codice di verifica TXT, DKIM, DMARC). Si aggiungono dove è gestito il DNS: oggi Widhost, dopo il punto 5 Cloudflare.
   Attenzione al record SPF: deve restare **uno solo**, con dentro sia Google sia Brevo (`include:spf.brevo.com`) se Brevo lo chiede.
3. Il mittente è `info@easyguest.it` (`MAIL_FROM` in `wrangler.jsonc`), da aggiungere in **Senders → Add a sender**. Le risposte vanno comunque all'ospite (Reply-To).
4. **SMTP & API → API Keys**: creare una chiave e conservarla per il punto 3.

## 2. Turnstile (antispam)

1. Cloudflare → **Turnstile** → Add widget, modalità *Managed*.
2. Hostname: `eg-website.<account>.workers.dev`, `www.easyguest.it`, `easyguest.it`, `localhost`.
3. Annotare **Site key** (pubblica) e **Secret key**.

Il widget è facoltativo: se mancano le chiavi, il modulo funziona con il solo campo trappola.

## 3. Progetto Workers collegato a GitHub

1. Cloudflare → **Workers & Pages → Create → Import a repository** → `paololibanore/eg-website`.
2. Impostazioni di build:
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy` (proposto da Cloudflare)
   - Rami diversi da main: attivare le build, comando `npx wrangler versions upload`. Ogni ramo ha così un indirizzo di anteprima.
3. **Variabili di build** (Settings → Build → Variables and secrets):
   - `NODE_VERSION` = `24`
   - `PUBLIC_TURNSTILE_SITE_KEY` = la Site key del punto 2
   - `SITE_LIVE` **non** va messa adesso: si aggiunge solo al go-live (punto 6).
4. **Segreti del Worker** (Settings → Variables and Secrets, tipo *Secret*):
   - `BREVO_API_KEY` = la chiave del punto 1
   - `TURNSTILE_SECRET` = la Secret key del punto 2

   Oppure da terminale: `npx wrangler secret put BREVO_API_KEY`.
5. Durante le prove, se le richieste devono arrivare a Sixeleven, cambiare temporaneamente `MAIL_TO` in `wrangler.jsonc`.

## 4. Login del pannello (sveltia-cms-auth)

Il pulsante "Accedi con GitHub" di Sveltia oggi passa da Netlify. Su Cloudflare serve un piccolo Worker dedicato.

1. Pubblicare **sveltia-cms-auth** (https://github.com/sveltia/sveltia-cms-auth) con il pulsante *Deploy to Cloudflare*
   del suo README. Si ottiene un indirizzo tipo `https://sveltia-cms-auth.<account>.workers.dev`.
2. GitHub → Settings → Developer settings → **OAuth Apps → New OAuth App**:
   - Homepage URL: l'indirizzo del sito
   - Authorization callback URL: `https://sveltia-cms-auth.<account>.workers.dev/callback`
   - annotare Client ID e generare un Client secret
3. Nel Worker `sveltia-cms-auth`, variabili:
   - `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` (come secret)
   - `ALLOWED_DOMAINS` = `eg-website.<account>.workers.dev, www.easyguest.it`
4. In `public/admin/config.yml` togliere il `#` da `base_url` e mettere l'indirizzo del Worker.
   Da quel momento il login funziona da Cloudflare e non più da Netlify.

## 5. Prove sull'indirizzo di Cloudflare

Su `https://eg-website.<account>.workers.dev` (o sull'anteprima del ramo):

- giro delle pagine IT ed EN, foto, mappa, cambio lingua;
- modulo in italiano e in inglese: arrivo della mail, non nello spam, "Rispondi" verso l'ospite;
- errore di invio: con una `BREVO_API_KEY` sbagliata il modulo deve mostrare il messaggio di errore e tenere i dati compilati;
- pannello `/admin/`: login con GitHub, salvataggio di prova, nuova build su Cloudflare;
- le pagine hanno `noindex` e `robots.txt` blocca tutto.

In locale: `npm run build`, poi `npx wrangler dev` (http://localhost:8787). I segreti per le prove locali vanno in un file
`.dev.vars` (escluso da git), per esempio `BREVO_API_KEY=...`.

## 6. Go-live: dominio su Cloudflare

Un dominio personalizzato su Workers richiede che il DNS di `easyguest.it` sia gestito da Cloudflare.

1. Cloudflare → **Add a domain** → `easyguest.it`, piano Free. Cloudflare importa i record esistenti.
2. Confrontare record per record con il pannello DNS di Widhost. In particolare: **MX di Google**, SPF, DKIM di Google,
   record di Brevo, verifiche TXT (Google, Search Console). Nessuno deve mancare.
3. Su Widhost cambiare i **nameserver** con i due indicati da Cloudflare. La propagazione richiede da pochi minuti a qualche ora.
4. Nel Worker `eg-website` → Settings → **Domains & Routes** → Custom domain: `www.easyguest.it` ed `easyguest.it`.
   Poi una **Redirect Rule** (Rules → Redirect Rules) da `easyguest.it/*` a `https://www.easyguest.it/${1}` con 301.
5. Aggiungere la variabile di build `SITE_LIVE` = `true` e ripubblicare (Deployments → Retry, o un commit).
6. Controllare su www.easyguest.it: nessun `noindex`, `robots.txt` aperto, modulo e pannello funzionanti.
7. In `wrangler.jsonc` aggiungere `"workers_dev": false`, così l'indirizzo `*.workers.dev` non resta online come copia del sito.
8. Dopo qualche giorno: scollegare il sito su Netlify ed eliminare `netlify.toml` e il ramo Netlify di `src/lib/site.ts`.
