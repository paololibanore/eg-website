# EasyGuest · prototipo sito Astro

Prototipo tecnico per capire come si aggiornano le schede degli appartamenti.
La grafica è volutamente neutra: verrà sostituita dalla direzione scelta (Portici o Cortile).

## Avvio

```bash
npm install
npm run dev          # http://localhost:4321
```

## Come si aggiorna una scheda

Ogni appartamento è una cartella in `src/content/apartments/` con `index.yaml` e le foto.
Ci sono tre modi per modificarla, e tutti scrivono sugli stessi file:

1. **Chat con Claude** (Claude Code o Cowork collegato alla cartella): si descrive la modifica a parole,
   Claude segue la skill `.claude/skills/aggiorna-appartamento`, valida, mostra il diff e pubblica dopo conferma.
2. **Pannello** per Cristina: `/admin/`, form con i campi della scheda. In locale:
   `npm run cms` in un terminale, `npm run dev` in un altro, poi http://localhost:4321/admin/index.html
3. **A mano**: si modifica `index.yaml` con un editor qualsiasi.

Prima di pubblicare: `npm run check` (valida tutte le schede) e `npm run build`.

## Pubblicazione

Hosting statico (Netlify o Cloudflare Pages) collegato al repository: ogni commit su `main`
avvia la build. Se una scheda non rispetta lo schema, la build si ferma e il sito online resta invariato.
