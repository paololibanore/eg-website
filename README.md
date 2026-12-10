# EasyGuest · sito Astro

Sito di EasyGuest con la grafica "Salotto 2". Prova online: https://eg-website.netlify.app/ (in passaggio a Cloudflare, vedi `docs/cloudflare.md`)

## Avvio

```bash
npm install
npm run dev          # http://localhost:4321
```

## Come si aggiorna una scheda

Ogni appartamento è una cartella in `src/content/apartments/` con `index.yaml` e le foto.
Ci sono tre modi per modificarla, e tutti scrivono sugli stessi file:

1. **Chat con un assistente AI** (Claude Code, Codex/ChatGPT collegato al repository): si descrive la modifica
   a parole, l'assistente segue `AGENTS.md` e la procedura `docs/aggiornare-schede.md`, valida e mostra il diff.
   Con Codex la modifica arriva come pull request, con l'anteprima del ramo da controllare prima di unirla.
2. **Pannello** per Cristina (Sveltia CMS): `/admin/`, form con i campi della scheda.
   Online si entra con "Accedi con GitHub" e ogni salvataggio è un commit.
   In locale, con `npm run dev` acceso, si apre http://localhost:4321/admin/index.html in Chrome o Edge,
   si sceglie "Lavora con Repository Locale" e la cartella del progetto: Sveltia scrive sui file, senza commit.
3. **A mano**: si modifica `index.yaml` con un editor qualsiasi.

Prima di pubblicare: `npm run check` (valida tutte le schede) e `npm run build`.

## Pubblicazione

Cloudflare Workers collegato al repository: ogni commit su `main` avvia la build e pubblica `dist/`.
Lo stesso Worker riceve il modulo di prenotazione (`worker/index.js`). Procedura e configurazione in `docs/cloudflare.md`. Se una scheda non rispetta lo schema, la build si ferma e il sito online resta invariato.
