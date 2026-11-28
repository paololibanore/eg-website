# Go-live EasyGuest · checklist

Stato al 10 novembre 2026. Sito di prova: https://eg-website.netlify.app/
Legenda: ✅ fatto · ⬜ da fare · chi: **S** Sixeleven, **C** Cristina, **S+C** insieme

---

## 1. Contenuti

- ⬜ **C** Rileggere testi IT ed EN di tutte le schede, in particolare le traduzioni inglesi
- ⬜ **C** Attico Piazza Savoia: confermare il numero di bagni (messo 1, ricavato dalle foto) e, se c'è, mandare la copertina in alta risoluzione
- ⬜ **C** Posizione esatta di The Heritage e Loft Augusta (le schede non hanno indirizzo, il pin è indicativo)
- ⬜ **C** Cozy Flat Gioberti: correggere il CIR (anche sul sito attuale)
- ✅ CIN e CIR presenti su tutte le schede online (`npm run check` li segnala se mancano)
- ⬜ **S+C** Foto dal sito attuale: decidere quante importarne (453 sul sito, 108 nelle schede)
- ⬜ **C** Recensioni recenti da Airbnb e Booking; verificare quella di Alain (data e fonte sconosciute)
- ⬜ **C** Approvare i testi di home, "Chi siamo" e "Per i proprietari", in particolare "incassi garantiti" e "senza costi fissi"
- ⬜ **S** Togliere le schede di prova (`test-apt-3`) prima dell'ultimo push

## 2. Legale e privacy

- ⬜ **S+C** Pagina **Privacy policy** in IT ed EN: modulo di richiesta, finalità, conservazione, Netlify come fornitore (dati in USA), diritti dell'interessato
- ⬜ **S** Collegare l'informativa alla casella di consenso del modulo
- ⬜ **S** Cookie: oggi il sito non usa cookie né servizi di terzi (font e mappa sono serviti dal sito). Se si aggiunge un sistema di statistiche, sceglierne uno senza cookie oppure aggiungere il banner
- ✅ Ragione sociale e C.F./P.IVA nel piè di pagina
- ⬜ **C** Verificare se servono altre informazioni obbligatorie (es. sede legale, REA) per il tipo di società

## 3. Modulo di richiesta

- ✅ Rilevamento dei moduli attivo su Netlify
- ⬜ **S** Notifica email verso cristina@easyguest.it (oggi può essere impostata verso Sixeleven per le prove)
- ⬜ **S+C** Prova di invio reale in italiano e in inglese: arrivo della mail, che non finisca nello spam, che "Rispondi" vada all'ospite
- ⬜ **S** Se arriva spam: attivare il reCAPTCHA di Netlify Forms (oggi c'è solo il campo trappola)

## 4. Pannello di gestione

- ⬜ **C** Account GitHub personale di Cristina; **S** aggiungerla come collaboratrice solo su `paololibanore/eg-website`
- ⬜ **S+C** Prova completa con il suo account: modifica di una scheda, nuova scheda, foto, posizione
- ⬜ **S** Breve guida per Cristina (cosa significa il pallino ●, perché una scheda non va online, cosa fare se la build fallisce)
- ⬜ **S+C** Netlify piano gratuito: circa 20 pubblicazioni al mese, ogni salvataggio è una pubblicazione. Decidere tra piano a pagamento e pubblicazione programmata
- ⬜ **S** Revocare token o autorizzazioni GitHub usati per le prove

## 5. Dominio, hosting e passaggio dal vecchio sito

- ⬜ **S** Backup completo del WordPress attuale (file e database) prima del cambio
- ⬜ **S** Elenco degli indirizzi del vecchio sito (sitemap di WordPress) e **redirect 301** verso le pagine nuove, in `netlify.toml`:
  - `/folio/<nome>/` → `/appartamenti/<slug>/` (18 appartamenti)
  - pagine WordPress (chi siamo, contatti, proprietari…) → pagine equivalenti
  - eventuali indirizzi inglesi e immagini molto linkate
- ⬜ **S** Pagina **404** personalizzata, in IT ed EN
- ⬜ **S** Su Netlify: aggiungere `www.easyguest.it` (principale) ed `easyguest.it` (reindirizzato), certificato HTTPS
- ⬜ **S** Un giorno prima: abbassare il TTL dei record DNS del sito su Widhost
- ⬜ **S** Il giorno del go-live su Widhost: `www` → CNAME `eg-website.netlify.app`, `easyguest.it` → record A indicato da Netlify. **Non toccare** i record della posta (MX di Google)
- ⬜ **S** Correggere il record SPF, che oggi non include Google: aggiungere `include:_spf.google.com` e verificare se Rackspace e Mailgun servono ancora
- ⬜ **S** Verificare che lo sblocco dell'indicizzazione sia avvenuto: su www.easyguest.it le pagine **non** devono avere `noindex` e `robots.txt` deve consentire l'accesso (si sblocca da solo quando Netlify pubblica in produzione sul dominio definitivo)

## 6. SEO tecnico

Già presenti: titolo e description per pagina, canonical, hreflang IT/EN, dati strutturati della scheda appartamento, testo leggibile senza JavaScript, font e immagini ottimizzati.

- ⬜ **S** **Sitemap XML** con le versioni IT/EN collegate, citata in `robots.txt`
- ⬜ **S** **Open Graph** e Twitter card su ogni pagina (titolo, descrizione, immagine: la copertina per le schede), per le anteprime su WhatsApp, Facebook, LinkedIn
- ⬜ **S** `hreflang="x-default"` verso la versione italiana
- ⬜ **S** Titoli e description più descrittivi, per esempio *"The Heritage · appartamento per 9 ospiti nel centro di Torino | EasyGuest"*
- ⬜ **S** Testo alternativo (`alt`) sulle foto principali delle schede (oggi è vuoto)
- ⬜ **S** Icone per telefono (apple-touch-icon), colore del tema, manifest
- ⬜ **S** Controllo Lighthouse (prestazioni) e verifica accessibilità WCAG 2.2 AA
- ⬜ **S+C** Statistiche: decidere se e quali (Plausible, Umami o Netlify Analytics non usano cookie)
- ⬜ **S** Google Search Console e Bing Webmaster Tools: verifica del dominio, invio sitemap

## 7. GEO · visibilità nei motori di risposta AI

L'obiettivo è che ChatGPT, Gemini, Perplexity, Claude e le risposte AI di Google trovino informazioni chiare, coerenti e strutturate su EasyGuest e sulle singole case.

- ⬜ **S** Dati strutturati dell'azienda in home (`LodgingBusiness` / `Organization`): nome, ragione sociale, P.IVA, anno di fondazione 2015, fondatrice Cristina Rondolino, telefono, email, area servita Torino, `sameAs` con Instagram e i profili Airbnb e Booking
- ⬜ **S** Schede: dati strutturati `VacationRental`, il tipo che Google usa per gli affitti brevi, con coordinate (dal campo posizione), foto, ospiti, camere, bagni, servizi, CIN come identificativo
- ⬜ **S** `BreadcrumbList` su elenco e schede
- ⬜ **S+C** Pagina o sezione **Domande frequenti** con risposte vere: orari di arrivo e partenza, parcheggio, tassa di soggiorno, animali, distanze da stazione e centro. Con dati strutturati `FAQPage`. È il formato che i motori di risposta citano più volentieri
- ⬜ **S** File **`llms.txt`**: chi è EasyGuest, cosa offre, elenco degli appartamenti con link, contatti
- ⬜ **S+C** `robots.txt`: decidere se consentire i crawler AI (GPTBot, ClaudeBot, PerplexityBot, Google-Extended). Per la GEO conviene consentirli
- ⬜ **S** Recensioni nei dati strutturati solo se reali e verificabili; Google non mostra stelline per le recensioni pubblicate dall'attività stessa, quindi il vantaggio è soprattutto di contenuto
- ⬜ **C** **Coerenza delle informazioni** ovunque: anno di fondazione 2015 (il profilo Airbnb e il vecchio sito dicono 2010), numero di case, contatti, indirizzo del sito nei profili Google Business, Airbnb, Booking, Instagram

## 8. Il giorno del go-live

- ⬜ `npm run check` e `npm run build` senza errori
- ⬜ Giro completo del sito in IT ed EN, su desktop e telefono
- ⬜ Invio di prova del modulo e arrivo della mail a Cristina
- ⬜ Salvataggio di prova dal pannello e build Netlify riuscita
- ⬜ Controllo a campione dei redirect dal vecchio sito
- ⬜ `robots.txt` e `noindex` sbloccati su www.easyguest.it
- ⬜ Search Console: invio sitemap e richiesta di indicizzazione della home
- ⬜ Nei giorni successivi: controllare le pagine 404 (log Netlify, Search Console) e aggiungere i redirect mancanti
