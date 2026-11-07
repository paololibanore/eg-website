# EasyGuest · sito

Sito statico Astro di EasyGuest, property manager boutique a Torino. Lingue: italiano (`/`) e inglese (`/en/`).

## Struttura

- `src/content/apartments/<slug>/index.yaml` + foto: una cartella per appartamento. È l'unico posto dove vivono i dati delle schede.
- `src/content/zones.yaml`: i quartieri.
- `src/content.config.ts`: lo schema che valida ogni scheda (CIN, CIR, servizi, foto esistenti, testi IT/EN).
- `src/components/` e `src/layouts/`: la grafica. Cambiarla non tocca i contenuti.
- `src/lib/i18n.ts`: testi dell'interfaccia ed etichette dei servizi in IT/EN.
- `public/admin/`: pannello di gestione (Decap/Sveltia CMS) che scrive sugli stessi file YAML.
- `scripts/`: aggiunta foto, formato YAML uniforme, controllo contenuti.

## Comandi

- `npm run dev`: anteprima locale su http://localhost:4321
- `npm run check`: uniforma il formato e valida tutte le schede
- `npm run build`: genera il sito in `dist/`
- `npm run foto -- <slug> foto1.jpg …`: aggiunge foto a una scheda
- `npm run cms` (insieme a `npm run dev`): pannello in locale su http://localhost:4321/admin/index.html

## Regole

- Per qualsiasi modifica alle schede segui la skill `aggiorna-appartamento`.
- Testi sempre in italiano e inglese.
- Non modificare lo schema per far passare un dato sbagliato: correggi il dato.
- Commit piccoli e descrittivi (`Scheda maison-chic: 7 posti letto, asciugatrice, 2 foto`). Push solo dopo conferma.
