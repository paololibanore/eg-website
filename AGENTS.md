# EasyGuest · sito

Istruzioni per chiunque lavori su questo progetto con un assistente AI: Claude Code (Sixeleven), Codex o ChatGPT (EasyGuest), o altri agenti. Claude legge questo file tramite `CLAUDE.md`. Se cambiano le regole, si aggiornano qui.

Sito statico Astro di EasyGuest, property manager boutique a Torino. Lingue: italiano (`/`) e inglese (`/en/`).

## Struttura

- `src/content/apartments/<slug>/index.yaml` + foto: una cartella per appartamento. È l'unico posto dove vivono i dati delle schede.
- `src/content/zones.yaml`: i quartieri.
- `src/content/vetrina.yaml`: quali schede danno le foto in apertura di home e pagina proprietari e le case in evidenza in home (si usa la copertina della scheda).
- `src/content.config.ts`: lo schema che valida ogni scheda (campi ammessi, zone, servizi, foto esistenti).
- `src/lib/completezza.js`: quando una scheda è abbastanza completa per comparire sul sito.
- `src/components/` e `src/layouts/`: la grafica. Cambiarla non tocca i contenuti.
- `src/styles/base.css`: lo stile del sito.
- `src/lib/i18n.ts`: testi dell'interfaccia IT/EN, etichette dei servizi, recensioni, contatti e dati fiscali.
- `public/admin/`: pannello di gestione (Sveltia CMS, configurazione in `config.yml`) che scrive sugli stessi file YAML.
- `public/mappa/centro.svg`: base della mappa, generata da OpenStreetMap con `npm run mappa` (area in `src/lib/mappa-area.js`).
- `worker/index.js`: la funzione Cloudflare che riceve il modulo di prenotazione e lo invia via email (Brevo). Configurazione in `wrangler.jsonc`.
- `public/_redirects`: redirect 301 dal vecchio sito.
- `scripts/`: aggiunta foto, formato YAML uniforme, controllo contenuti, controllo peso foto, generazione mappa.
- `docs/`: procedure e checklist (`aggiornare-schede.md`, `go-live.md`, `cloudflare.md`).
- `design/`: prototipi grafici, solo riferimento. Non fanno parte del sito.

## Ambiente e comandi

- Node 24 (vedi `.nvmrc`). Installazione: `npm ci`.
- `npm run dev`: anteprima locale su http://localhost:4321
- `npm run check`: uniforma il formato delle schede e le valida; segnala schede incomplete, CIN/CIR mancanti, posizioni fuori mappa
- `npm run build`: genera il sito in `dist/` (fallisce se una foto supera 1 MB o una scheda non rispetta lo schema)
- `npm run foto -- <slug> foto1.jpg …`: aggiunge foto a una scheda, ridotte a 2000 px
- `npm run mappa`: rigenera la base della mappa (serve solo se cambia l'area)
- Pannello in locale: con `npm run dev` acceso, http://localhost:4321/admin/index.html in Chrome o Edge, "Lavora con Repository Locale" (scrive sui file, senza commit)

Prima di proporre qualsiasi modifica: `npm run check` e `npm run build` devono terminare senza errori.

## Chi fa cosa

**EasyGuest (Cristina), con Codex/ChatGPT o con il pannello: i contenuti, con push diretto su `main`.**
Modifiche di contenuto:
- le schede in `src/content/apartments/` (testi, dati, foto, posizione, pubblicazione), seguendo `docs/aggiornare-schede.md`;
- le descrizioni dei quartieri in `src/content/zones.yaml`;
- la vetrina in `src/content/vetrina.yaml` (foto in apertura e case in evidenza), anche dal pannello alla voce Vetrina;
- le recensioni (`REVIEWS`), i contatti (`CONTACT`) e i testi delle pagine in `src/lib/i18n.ts`, solo nei valori di testo, senza cambiare la struttura del file.

Modifiche di struttura, cioè tutto il resto, in particolare:
- schema e regole (`src/content.config.ts`, `src/lib/completezza.js`);
- grafica e codice (`src/components/`, `src/layouts/`, `src/styles/`, `src/pages/`, `src/lib/` a parte i testi indicati sopra);
- configurazione (`astro.config.mjs`, `wrangler.jsonc`, `worker/`, `netlify.toml`, `package.json`, `public/admin/`, `public/_redirects`, `scripts/`).

Le modifiche di struttura si possono fare, ma solo tramite **pull request** verso `main`, mai con push diretto: Sixeleven le controlla prima di unirle. Se una richiesta tocca anche un solo file di struttura, l'assistente lo dice e porta tutto il lavoro su un ramo con pull request.

**Sixeleven (Paolo), con Claude Code: tutto il resto.** Grafica, codice, schema, pannello, configurazione, hosting.

## Flusso di lavoro

- Il riferimento è il repository GitHub `paololibanore/eg-website`, ramo `main`. Ogni commit su `main` pubblica il sito (Cloudflare; Netlify finché il dominio non è passato a Cloudflare).
- Prima di iniziare: partire dall'ultima versione di `main` (`git pull`).
- **EasyGuest con Codex, modifiche di contenuto**: commit e push direttamente su `main`, dopo che `npm run check` e `npm run build` sono terminati senza errori. Il push pubblica subito il sito: controllarlo sull'indirizzo del sito appena la build è finita.
- **EasyGuest con Codex, modifiche di struttura**: lavorare su un ramo e aprire una **pull request** verso `main`, mai commit diretti su `main`. Cloudflare (e Netlify, finché è attivo) crea un'anteprima del ramo; Sixeleven la controlla e la unisce.
- **EasyGuest con il pannello**: ogni salvataggio è un commit su `main` e una pubblicazione. Il pannello impedisce i dati non validi e mostra con il pallino ● i campi necessari per pubblicare.
- **Sixeleven**: commit su `main` o pull request; push solo dopo conferma.
- Commit piccoli, con messaggi in italiano che dicono cosa cambia (`Scheda maison-chic: 7 posti letto, asciugatrice, 2 foto`).
- Una pull request per argomento. Se nel frattempo `main` è cambiato, aggiornare il ramo prima di unire.

## Regole sui contenuti

- Testi sempre in **italiano e inglese**. Se arriva solo l'italiano, tradurre in inglese con lo stesso tono e dirlo nel riepilogo.
- Non modificare lo schema per far passare un dato sbagliato: correggere il dato.
- Testi in italiano naturale: niente em-dash, antitesi a effetto ("non X, ma Y"), formule enfatiche, punti esclamativi di troppo.
- Posizionamento: boutique, tra i primi a Torino, ogni appartamento seguito di persona. Evitare formule che sminuiscono ("piccolo", "poche case"): usare "case scelte", "un numero limitato di case".
- Anno di fondazione: **2014** (il vecchio sito e alcuni profili riportano 2010 per errore).
- Patrizia non fa più parte della società: non citarla. Le vecchie recensioni che la nominano non vanno usate.
- Non inventare dati (orari, servizi, distanze, numeri): se mancano, chiederli.
- Le recensioni restano nella lingua originale dell'ospite, trascritte senza modifiche.

## Contesto

- Cliente: EasyGuest (easyguest.it), OM-EasyGuest s.a.s., property manager boutique a Torino fondato nel 2014 da Cristina Rondolino. Questo sito sostituisce il vecchio WordPress.
- Grafica: direzione "Salotto 2". Logo al centro, Cormorant Garamond + Mulish (serviti dal sito), bianco panna, grigio #EAEAEA, teal per i dettagli e per il solo pulsante pieno "Prenota ora". Teal del logo #0097B0, teal per testi e pulsanti #007A8C.
- Prenotazione: non c'è un motore con disponibilità. "Prenota ora" porta al modulo `/prenota/` (o `/prenota/<slug>/`), che il Worker Cloudflare (`worker/index.js`) invia via email a Cristina con Brevo.
- Schede: obbligatorio solo il nome in italiano; sul sito compaiono solo le schede complete (copertina, almeno 3 foto, zona, ospiti, camere, bagni). CIN e CIR facoltativi: `npm run check` avvisa se mancano.
- Mappa: statica, da OpenStreetMap; i pin vengono dal campo `posizione` delle schede.
- Pannello: Sveltia CMS su `/admin/`, login con GitHub tramite il Worker `sveltia-cms-auth` su Cloudflare (`base_url` in `public/admin/config.yml`).
- Hosting: Cloudflare Workers, procedura in `docs/cloudflare.md`. Durante il passaggio resta attivo anche Netlify (https://eg-website.netlify.app/). Il sito resta escluso dai motori di ricerca finché la build di `main` non ha `SITE_LIVE=true` (si imposta al go-live).
- Punti aperti e passi per la pubblicazione: `docs/go-live.md`.
