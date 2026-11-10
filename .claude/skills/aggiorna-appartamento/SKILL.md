---
name: aggiorna-appartamento
description: Aggiorna, aggiunge, nasconde o rimuove una scheda appartamento del sito EasyGuest (testi IT/EN, posti letto, servizi, codici CIN/CIR, foto). Usala per ogni richiesta che riguarda il contenuto degli appartamenti.
---

# Aggiornare una scheda appartamento

Ogni appartamento è una cartella `src/content/apartments/<slug>/` con:
- `index.yaml`: i dati della scheda (vedi lo schema in `src/content.config.ts`)
- le foto (`01.jpg`, `02.jpg` …), citate per nome in `copertina` e `foto`

I quartieri ammessi sono le chiavi di `src/content/zones.yaml`. I servizi ammessi sono in `SERVIZI` in `src/content.config.ts`, con le etichette IT/EN in `src/lib/i18n.ts`.

## Procedura

1. **Capisci la richiesta e trova la scheda.** Se l'appartamento non è chiaro, elenca le cartelle e chiedi conferma. Obbligatorio è solo il nome in italiano, ma la scheda va online solo se ha copertina, almeno 3 foto (copertina compresa), zona, ospiti, camere e bagni (`src/lib/completezza.js`). Per un nuovo appartamento chiedi questi dati e anche CIN e CIR; se mancano, salva comunque e segnala che la scheda resterà fuori dal sito, o senza codici, finché non arrivano.
2. **Modifica solo i campi richiesti** in `index.yaml`, lasciando invariato il resto. Il file usa lo stesso formato YAML del pannello di gestione (`npm run format` lo uniforma).
   - I testi vanno sempre in **italiano e inglese**. Se l'utente scrive solo in italiano, traduci tu in inglese con lo stesso tono e segnalalo nel riepilogo.
   - Se cambiano posti letto, camere o servizi, controlla che la descrizione non dica cose ormai sbagliate e proponi la correzione.
   - Il CIR va sempre tra virgolette (`"00127208104"`).
   - `posizione` è il punto sulla mappa, come testo GeoJSON con prima la longitudine: `'{"type":"Point","coordinates":[7.6932,45.0681]}'`. Se cambia l'indirizzo, aggiorna anche la posizione (o segnala che va rimessa dal pannello).
3. **Foto nuove:** usa lo script, che ridimensiona, rinomina e aggiorna la scheda:
   `npm run foto -- <slug> percorso/foto1.jpg percorso/foto2.jpg [--copertina]`
   Per togliere una foto, rimuovila dalla lista `foto` e cancella il file. Per cambiare l'ordine, riordina la lista.
4. **Nascondere** un appartamento: `pubblicato: false` (la scheda resta, il sito non la mostra). **Rimuovere** del tutto: cancella la cartella, solo dopo conferma esplicita.
5. **Controlla:** `npm run check` (uniforma anche il formato). Se lo schema segnala un errore, correggilo e rilancia. Non aggirare mai lo schema modificando `src/content.config.ts` per far passare un dato.
6. **Verifica la build:** `npm run build` deve terminare senza errori.
7. **Riepilogo per l'utente**, in italiano: cosa è cambiato (campo per campo, prima → dopo), le traduzioni fatte, eventuali dubbi. Mostra il `git diff` della scheda.
8. **Pubblica solo dopo conferma:** `git add` della cartella dell'appartamento, commit con messaggio `Scheda <slug>: <cosa è cambiato>`, `git push`. Il deploy parte da solo.

## Esempi di richieste

- "Maison Chic ora ha 7 posti letto e l'asciugatrice, aggiungi queste due foto"
- "Nascondi Mole 33 fino a marzo"
- "Nuovo appartamento in Via Garibaldi 12, ecco testi e foto"
- "Metti The Heritage primo nell'elenco"
