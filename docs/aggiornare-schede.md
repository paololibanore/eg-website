# Aggiornare una scheda appartamento

Procedura per aggiungere, modificare, nascondere o rimuovere un appartamento, valida per qualsiasi assistente (Claude Code, Codex, ChatGPT) e per chi lavora a mano. Le regole generali sono in `AGENTS.md`.

Ogni appartamento è una cartella `src/content/apartments/<slug>/` con:
- `index.yaml`: i dati della scheda (schema in `src/content.config.ts`)
- le foto, citate per nome in `copertina` e `foto`

I quartieri ammessi sono le chiavi di `src/content/zones.yaml`. I servizi ammessi sono in `SERVIZI` in `src/content.config.ts`, con le etichette IT/EN in `src/lib/i18n.ts`.

Le foto in apertura di home e pagina proprietari, la foto di "Chi siamo" e le case in evidenza in home si scelgono in `src/content/vetrina.yaml` (o nel pannello, voce Vetrina) indicando lo slug di una scheda: si usa la sua copertina. Se si nasconde o si elimina una scheda usata lì, aggiornare anche la vetrina; `npm run check` lo segnala.

## Procedura

1. **Capire la richiesta e trovare la scheda.** Se l'appartamento non è chiaro, elencare le cartelle e chiedere conferma. Obbligatorio è solo il nome in italiano, ma la scheda va online solo se ha copertina, almeno 3 foto (copertina compresa), zona, ospiti, camere e bagni (`src/lib/completezza.js`). Per un nuovo appartamento chiedere questi dati e anche CIN e CIR; se mancano, salvare comunque e segnalare che la scheda resterà fuori dal sito, o senza codici, finché non arrivano.
2. **Modificare solo i campi richiesti** in `index.yaml`, lasciando invariato il resto. `npm run format` uniforma il formato.
   - I testi vanno sempre in **italiano e inglese**. Se la richiesta è solo in italiano, tradurre in inglese con lo stesso tono e segnalarlo nel riepilogo.
   - Se cambiano posti letto, camere o servizi, controllare che la descrizione non dica cose ormai sbagliate e proporre la correzione.
   - Il CIR va sempre tra apici (`'00127208104'`), come lo scrive il pannello.
   - `posizione` è il punto sulla mappa, come testo GeoJSON con prima la longitudine: `'{"type":"Point","coordinates":[7.6932,45.0681]}'`. Se cambia l'indirizzo, aggiornare anche la posizione (o segnalare che va rimessa dal pannello).
   - I campi facoltativi vuoti non si scrivono: niente `null` né `''`.
   - La `descrizione` accetta formattazione semplice: riga vuota tra i paragrafi, a capo con una riga singola, elenchi con `- ` o `1. `, `**grassetto**`, `*corsivo*`, e i tag `<b>`, `<i>`, `<br>`. Altro HTML viene mostrato come testo (`src/lib/testo.ts`).
3. **Foto nuove:** usare lo script, che ridimensiona, rinomina, toglie i dati GPS e aggiorna la scheda:
   `npm run foto -- <slug> percorso/foto1.jpg percorso/foto2.jpg [--copertina]`
   Ogni foto deve restare sotto 1 MB (altrimenti la build si ferma). Per togliere una foto, rimuoverla dalla lista `foto` e cancellare il file. Per cambiare l'ordine, riordinare la lista.
4. **Nascondere** un appartamento: `pubblicato: false` (la scheda resta, il sito non la mostra). **Rimuovere** del tutto: cancellare la cartella, solo dopo conferma esplicita.
5. **Controllare:** `npm run check` (uniforma anche il formato). Se lo schema segnala un errore, correggere il dato e rilanciare. Non aggirare mai lo schema modificando `src/content.config.ts`.
6. **Verificare la build:** `npm run build` deve terminare senza errori.
7. **Riepilogo**, in italiano: cosa è cambiato (campo per campo, prima → dopo), le traduzioni fatte, eventuali dubbi, il `git diff` della scheda.
8. **Pubblicare** secondo il flusso di `AGENTS.md`: EasyGuest fa commit e push direttamente su `main` e controlla il sito pubblicato (la pull request serve solo se la modifica tocca file di struttura); Sixeleven fa commit e push dopo conferma. Messaggio: `Scheda <slug>: <cosa è cambiato>`.

## Esempi di richieste

- "Maison Chic ora ha 7 posti letto e l'asciugatrice, aggiungi queste due foto"
- "Nascondi Mole 33 fino a marzo"
- "Nuovo appartamento in Via Garibaldi 12, ecco testi e foto"
- "Metti The Heritage primo nell'elenco"
