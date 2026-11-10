# EasyGuest · sito

Sito statico Astro di EasyGuest, property manager boutique a Torino. Lingue: italiano (`/`) e inglese (`/en/`).

## Struttura

- `src/content/apartments/<slug>/index.yaml` + foto: una cartella per appartamento. È l'unico posto dove vivono i dati delle schede.
- `src/content/zones.yaml`: i quartieri.
- `src/content.config.ts`: lo schema che valida ogni scheda (CIN, CIR, servizi, foto esistenti, testi IT/EN).
- `src/components/` e `src/layouts/`: la grafica. Cambiarla non tocca i contenuti.
- `src/lib/i18n.ts`: testi dell'interfaccia ed etichette dei servizi in IT/EN.
- `public/admin/`: pannello di gestione (Sveltia CMS, configurazione in `config.yml`) che scrive sugli stessi file YAML.
- `scripts/`: aggiunta foto, formato YAML uniforme, controllo contenuti, controllo peso foto (max 1 MB, blocca la build).

## Comandi

- `npm run dev`: anteprima locale su http://localhost:4321
- `npm run check`: uniforma il formato e valida tutte le schede
- `npm run build`: genera il sito in `dist/`
- `npm run foto -- <slug> foto1.jpg …`: aggiunge foto a una scheda
- Pannello in locale: con `npm run dev` acceso, http://localhost:4321/admin/index.html in Chrome o Edge, "Lavora con Repository Locale" (scrive sui file, senza commit)

## Regole

- Per qualsiasi modifica alle schede segui la skill `aggiorna-appartamento`.
- Testi sempre in italiano e inglese.
- Non modificare lo schema per far passare un dato sbagliato: correggi il dato.
- Commit piccoli e descrittivi (`Scheda maison-chic: 7 posti letto, asciugatrice, 2 foto`). Push solo dopo conferma.

## Contesto del progetto (passaggio da Cowork, novembre 2026)

- Cliente: EasyGuest (easyguest.it), property manager boutique a Torino, fondato nel 2015 da Cristina Rondolino. Oggi il sito è su WordPress; questo progetto lo sostituisce.
- Posizionamento: boutique, tra i primi a Torino, ogni appartamento seguito di persona. Evitare formule che sminuiscono ("piccolo", "poche case"): usare "case scelte", "un numero limitato di case".
- Patrizia non fa più parte della società: non citarla. Le vecchie recensioni che la nominano non vanno usate.
- Anno di fondazione: 2015 (il sito attuale riporta 2010 per errore).
- Layout: scelta la direzione "Salotto 2" (prototipo in `design/prototipo-salotto-2/`, da vedere con `python3 -m http.server 4400 --bind 127.0.0.1 --directory design`). Logo al centro, Cormorant Garamond + Mulish, bianco panna, grigio #EAEAEA, teal per i dettagli e per il solo pulsante pieno "Prenota ora". Le direzioni scartate (Portici, Cortile, Salotto, Tetti) restano in `design/` come riferimento.
- La grafica in `src/` segue Salotto 2: `src/styles/base.css` e i componenti in `src/components/`. Font self-hosted tramite `fonts` in `astro.config.mjs`.
- Prenotazione: non c'è un motore con disponibilità. "Prenota ora" porta al modulo `/prenota/` (o `/prenota/<slug>/`), predisposto per Netlify Forms (`data-netlify`). Mappa statica del centro da OpenStreetMap: base in `public/mappa/centro.svg` (rigenerare con `npm run mappa`, area in `src/lib/mappa-area.js`), pin dal campo `posizione` delle schede (punto GeoJSON scelto sulla mappa del pannello).
- Colori brand: teal del logo #0097B0, teal per testi e pulsanti #007A8C. Logo vettoriale in `design/prototipo-layout/img/logo-*.svg`.
- Pannello: Sveltia CMS, backend GitHub su `paololibanore/eg-website`, login tramite l'OAuth di Netlify. Ogni salvataggio online è un commit su `main` e quindi una build Netlify (piano gratuito: circa 20 build al mese). Cristina userà un suo account GitHub collaboratore solo di questo repository.
- Hosting: Netlify (https://eg-website.netlify.app/), repository GitHub `paololibanore/eg-website`. Il sito resta in noindex finché non è in produzione su www.easyguest.it.
- Schede: obbligatorio solo il nome IT; online compaiono solo quelle complete (copertina, 3 foto, zona, ospiti, camere, bagni). CIN/CIR facoltativi e senza controllo di formato: `npm run check` avvisa se mancano o sono insoliti. Il campo `link_prenotazione` resta nello schema ma non è più nel pannello né usato dal sito.
- Aperti: recensioni recenti da Airbnb/Booking, CIR di Cozy Flat da correggere anche sul sito attuale.
- Comunicazione con Paolo (Sixeleven): sempre in italiano. Testi per il cliente in italiano naturale, senza antitesi a effetto, em-dash o formule enfatiche.
