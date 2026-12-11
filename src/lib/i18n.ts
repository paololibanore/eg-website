export type Lang = 'it' | 'en';
type T = { it: string; en: string };

/** Percorsi delle pagine nelle due lingue */
export const routes = {
  home: { it: '/', en: '/en/' },
  about: { it: '/#chi-siamo', en: '/en/#chi-siamo' },
  list: { it: '/appartamenti/', en: '/en/apartments/' },
  apt: { it: (slug: string) => `/appartamenti/${slug}/`, en: (slug: string) => `/en/apartments/${slug}/` },
  owners: { it: '/proprietari/', en: '/en/owners/' },
  /** richiesta di prenotazione: generica o già impostata su un appartamento */
  book: { it: (slug?: string) => (slug ? `/prenota/${slug}/` : '/prenota/'), en: (slug?: string) => (slug ? `/en/book/${slug}/` : '/en/book/') },
  thanks: { it: '/prenota/grazie/', en: '/en/book/thanks/' },
};

export const SERVIZI_LABEL: Record<string, T> = {
  'vista-mole': { it: 'Vista sulla Mole', en: 'View of the Mole' },
  terrazza: { it: 'Terrazza', en: 'Terrace' },
  balcone: { it: 'Balcone', en: 'Balcony' },
  giardino: { it: 'Giardino', en: 'Garden' },
  'posto-auto': { it: 'Posto auto gratuito', en: 'Free parking space' },
  ascensore: { it: 'Ascensore', en: 'Lift' },
  'aria-condizionata': { it: 'Aria condizionata', en: 'Air conditioning' },
  scrivania: { it: 'Area smart working', en: 'Workspace' },
  lavastoviglie: { it: 'Lavastoviglie', en: 'Dishwasher' },
  lavatrice: { it: 'Lavatrice', en: 'Washing machine' },
  asciugatrice: { it: 'Asciugatrice', en: 'Dryer' },
  wifi: { it: 'Wi‑Fi', en: 'Wi‑Fi' },
  tv: { it: 'TV', en: 'TV' },
  'smart-tv': { it: 'Smart TV', en: 'Smart TV' },
  cucina: { it: 'Cucina attrezzata', en: 'Equipped kitchen' },
  culla: { it: 'Culla per neonati', en: 'Baby cot' },
};

/** Icona di ogni servizio (disegni in src/components/Icon.astro) */
export const SERVIZI_ICON: Record<string, string> = {
  'vista-mole': 'view', terrazza: 'sun', balcone: 'sun', giardino: 'leaf', 'posto-auto': 'car', ascensore: 'lift',
  'aria-condizionata': 'snow', scrivania: 'desk', lavastoviglie: 'dish', lavatrice: 'wash', asciugatrice: 'wash',
  wifi: 'wifi', tv: 'tv', 'smart-tv': 'tv', cucina: 'pan', culla: 'cot',
};

/** Servizi mostrati per primi nella scheda */
export const SERVIZI_ORDINE = ['vista-mole', 'terrazza', 'balcone', 'giardino', 'posto-auto', 'ascensore', 'aria-condizionata', 'scrivania'];

export const ui = {
  it: {
    nav_apts: 'Appartamenti', nav_owners: 'Proprietari', nav_owners_long: 'Per i proprietari', nav_about: 'Chi siamo', nav_contact: 'Contatti',
    book_now: 'Prenota ora', book_verb: 'Prenota', menu: 'Menu', lang_label: 'Lingua', main_nav: 'Navigazione principale',
    guests: (n: number) => `${n} ${n === 1 ? 'ospite' : 'ospiti'}`,
    bedrooms: (n: number) => `${n} ${n === 1 ? 'camera' : 'camere'}`,
    baths: (n: number) => `${n} ${n === 1 ? 'bagno' : 'bagni'}`,
    guest_word: (n: number) => (n === 1 ? 'ospite' : 'ospiti'),
    bedroom_word: (n: number) => (n === 1 ? 'camera' : 'camere'),
    bath_word: (n: number) => (n === 1 ? 'bagno' : 'bagni'),
    up_to: (n: number) => `fino a ${n} ${n === 1 ? 'ospite' : 'ospiti'}`,

    hero_kicker: 'Torino · dal 2014',
    hero_title: 'Case scelte nel cuore<br><em>di Torino</em>',
    hero_lead: 'Siamo una Property Manager Boutique, seguiamo di persona un numero selezionato di appartamenti nel centro di Torino',
    see_homes: 'Scopri le case', cta_owner: 'Affida la tua casa',
    intro_title: 'Ogni casa ha qualcuno <em>che la conosce</em>',
    intro_lead: 'Scegliamo gli appartamenti uno per uno, li prepariamo prima di ogni arrivo e restiamo a disposizione degli ospiti per tutto il soggiorno.',
    where_title: 'Dove soggiornare', all_homes_map: (n: number) => `Tutte le ${n} case e la mappa`,
    about_title: 'Dal 2014, <em>tra i primi a Torino</em>',
    about_lead: 'Cristina Rondolino ha fondato EasyGuest nel 2014, quando gli affitti brevi in città erano agli inizi e i proprietari timidamente iniziavano ad affittare case ai turisti. Oggi, con EasyGuest, segue un numero selezionato e limitato di case in centro città.',
    original: 'Recensione originale', reviews: 'Recensioni degli ospiti', prev: 'Recensione precedente', next: 'Recensione successiva', review_n: (i: number, n: number) => `Recensione ${i} di ${n}`,
    owners_band_title: 'Hai una casa a Torino? <em>Ce ne occupiamo noi</em>',
    owners_band_lead: 'Gestione, promozione, accoglienza e pulizie. Tu decidi quando usare la tua casa, noi pensiamo a tutto il resto.',

    list_title: 'Gli appartamenti',
    list_lead: (n: number) => `${n} case nel centro di Torino, dal Quadrilatero Romano al quartiere di Vanchiglia. Passa sopra un appartamento per vederlo sulla mappa.`,
    map_label: 'Mappa del centro di Torino con gli appartamenti',
    map_note: 'Posizioni indicative.',

    all_homes: 'Tutte le case', all_photos: 'Tutte le foto', open_photo: 'Apri foto', photo: 'foto', close: 'Chiudi',
    services: 'Servizi', the_zone: 'La zona', more_apts: 'Altri appartamenti',
    codes_note: 'Codice Identificativo Nazionale e Codice Identificativo Regionale, obbligatori per gli affitti brevi.',
    book_direct: 'Prenota direttamente',
    book_box: (n: number) => `Fino a ${n} ${n === 1 ? 'ospite' : 'ospiti'}. Indicaci le date e il numero di ospiti: controlliamo la disponibilità e ti rispondiamo con il prezzo del soggiorno.`,
    who_replies: 'Ti risponderà personalmente Cristina con la migliore proposta per le vostre esigenze.',

    owners_kicker: 'Per i proprietari',
    owners_title: 'La tua casa,<br><em>seguita come la nostra</em>',
    owners_lead: 'Dal 2014 gestiamo appartamenti nel centro di Torino per conto dei proprietari. Ne seguiamo un numero limitato, per conoscerli tutti di persona.',
    lets_talk: 'Parliamone',
    why_title: 'Perché affidarci <em>la tua casa</em>',
    process: 'Il percorso', how_title: 'Come <em>funziona</em>',
    for_guests: 'Per i tuoi ospiti', guests_title: 'Cosa trovano <em>quando arrivano</em>',
    tell_us: 'Raccontaci <em>la tua casa</em>', tell_us_lead: 'Scrivici o chiamaci per una prima valutazione della casa.',

    req_kicker: 'Richiesta di prenotazione',
    req_title_apt: (name: string) => `Prenota <em>${name}</em>`, req_title: 'Prenota <em>il tuo soggiorno</em>',
    req_lead: 'Indicaci le date e il numero di ospiti. Controlliamo la disponibilità e ti rispondiamo con la nostra migliore offerta.',
    f_apt: 'Appartamento', f_apt_none: 'Non ho ancora scelto, consigliatemi voi',
    f_arrival: 'Arrivo', f_departure: 'Partenza', f_guests: 'Ospiti', f_name: 'Nome e cognome', f_email: 'Email',
    f_phone: 'Telefono', f_message: 'Messaggio', optional: 'facoltativo',
    f_message_ph: 'Orario di arrivo, culla, parcheggio, altre richieste',
    f_privacy: 'Ho letto l’informativa privacy e acconsento al trattamento dei dati per rispondere alla richiesta.',
    f_send: 'Invia la richiesta',
    f_err: 'Compila date, ospiti, nome, email e il consenso alla privacy.',
    f_err_dates: 'La partenza deve essere dopo l’arrivo.',
    f_err_send: 'Non siamo riusciti a inviare la richiesta. Riprova tra qualche minuto, oppure scrivici o chiamaci: trovi i contatti in fondo alla pagina.',
    f_err_spam: 'Il controllo antispam non è andato a buon fine. Ricarica la pagina e riprova.',
    sum_none_kicker: 'Non hai ancora scelto?', sum_none_title: 'Ti consigliamo noi',
    sum_none_text: 'Scrivici date e numero di ospiti: ti proponiamo le case libere più adatte alle vostre esigenze',
    back_to_listing: 'Torna alla scheda',
    thanks_title: 'Grazie, <em>abbiamo ricevuto la richiesta</em>',
    thanks_lead: 'Ti rispondiamo via email con disponibilità e prezzo del soggiorno. Per qualsiasi cosa puoi anche chiamarci.',
    back_home: 'Torna alla home',

    phone_label: 'Telefono', site: 'Il sito', follow: 'Seguici',
    foot_claim: 'Property manager boutique a Torino, dal 2014.',
    rights: 'Tutti i diritti riservati', vat_label: 'C.F./P.IVA',
    meta_home: 'EasyGuest, property manager boutique a Torino dal 2014: appartamenti scelti nel centro, seguiti di persona.',
    meta_owners: 'Affida a EasyGuest il tuo appartamento a Torino: gestione, promozione, accoglienza e pulizie, seguite di persona dal 2014.',
  },
  en: {
    nav_apts: 'Apartments', nav_owners: 'Owners', nav_owners_long: 'For owners', nav_about: 'About us', nav_contact: 'Contact',
    book_now: 'Book now', book_verb: 'Book', menu: 'Menu', lang_label: 'Language', main_nav: 'Main navigation',
    guests: (n: number) => `${n} ${n === 1 ? 'guest' : 'guests'}`,
    bedrooms: (n: number) => `${n} ${n === 1 ? 'bedroom' : 'bedrooms'}`,
    baths: (n: number) => `${n} ${n === 1 ? 'bath' : 'baths'}`,
    guest_word: (n: number) => (n === 1 ? 'guest' : 'guests'),
    bedroom_word: (n: number) => (n === 1 ? 'bedroom' : 'bedrooms'),
    bath_word: (n: number) => (n === 1 ? 'bath' : 'baths'),
    up_to: (n: number) => `up to ${n} ${n === 1 ? 'guest' : 'guests'}`,

    hero_kicker: 'Turin · since 2014',
    hero_title: 'Selected homes in the heart<br><em>of Turin</em>',
    hero_lead: 'We are a boutique property management company. We personally look after a select number of apartments in central Turin',
    see_homes: 'See the homes', cta_owner: 'List your home',
    intro_title: 'Every home has someone <em>who knows it</em>',
    intro_lead: 'We choose each apartment one by one, prepare it before every arrival and stay on hand for guests throughout their stay.',
    where_title: 'Where to stay', all_homes_map: (n: number) => `All ${n} homes and the map`,
    about_title: 'Since 2014, <em>among the first in Turin</em>',
    about_lead: 'Cristina Rondolino founded EasyGuest in 2014, when short-term rentals in the city were in their infancy and owners were tentatively beginning to let their homes to tourists. Today, through EasyGuest, she looks after a limited selection of homes in the city centre.',
    original: 'Original review', reviews: 'Guest reviews', prev: 'Previous review', next: 'Next review', review_n: (i: number, n: number) => `Review ${i} of ${n}`,
    owners_band_title: 'Own a home in Turin? <em>We take care of it</em>',
    owners_band_lead: 'Management, promotion, guest welcome and cleaning. You decide when to use your home. We take care of everything else.',

    list_title: 'The apartments',
    list_lead: (n: number) => `${n} homes in the centre of Turin, from the Quadrilatero Romano to the Vanchiglia neighbourhood. Hover over an apartment to see it on the map.`,
    map_label: 'Map of central Turin with the apartments',
    map_note: 'Approximate positions.',

    all_homes: 'All homes', all_photos: 'All photos', open_photo: 'Open photo', photo: 'photo', close: 'Close',
    services: 'Amenities', the_zone: 'The area', more_apts: 'More apartments',
    codes_note: 'National and regional identification codes, required by Italian law for short‑term rentals.',
    book_direct: 'Book direct',
    book_box: (n: number) => `Up to ${n} ${n === 1 ? 'guest' : 'guests'}. Tell us your dates and how many guests: we check availability and reply with the price of your stay.`,
    who_replies: 'Cristina will reply personally with the best offer for your needs.',

    owners_kicker: 'For owners',
    owners_title: 'Your home,<br><em>looked after like ours</em>',
    owners_lead: 'Since 2014 we have managed apartments in central Turin on behalf of their owners. We look after a limited number so that we know each one in person.',
    lets_talk: 'Let’s talk',
    why_title: 'Why entrust us <em>with your home</em>',
    process: 'The process', how_title: 'How it <em>works</em>',
    for_guests: 'For your guests', guests_title: 'What they find <em>when they arrive</em>',
    tell_us: 'Tell us about <em>your home</em>', tell_us_lead: 'Write or call us for a first assessment of your home.',

    req_kicker: 'Booking request',
    req_title_apt: (name: string) => `Book <em>${name}</em>`, req_title: 'Book <em>your stay</em>',
    req_lead: 'Tell us your dates and how many guests. We check availability and reply with our best offer.',
    f_apt: 'Apartment', f_apt_none: 'Not sure yet, please suggest one',
    f_arrival: 'Arrival', f_departure: 'Departure', f_guests: 'Guests', f_name: 'Full name', f_email: 'Email',
    f_phone: 'Phone', f_message: 'Message', optional: 'optional',
    f_message_ph: 'Arrival time, cot, parking, other requests',
    f_privacy: 'I have read the privacy notice and agree to my data being used to answer this request.',
    f_send: 'Send request',
    f_err: 'Please fill in dates, guests, name, email and the privacy consent.',
    f_err_dates: 'Departure must be after arrival.',
    f_err_send: 'We could not send your request. Please try again in a few minutes, or email or call us: our contact details are at the bottom of the page.',
    f_err_spam: 'The spam check failed. Please reload the page and try again.',
    sum_none_kicker: 'Not sure yet?', sum_none_title: 'We’ll suggest one',
    sum_none_text: 'Tell us your dates and how many guests: we’ll suggest the available homes that best suit your needs.',
    back_to_listing: 'Back to the listing',
    thanks_title: 'Thank you, <em>we have your request</em>',
    thanks_lead: 'We will reply by email with availability and the price of your stay. You can also call us if you need anything.',
    back_home: 'Back to the home page',

    phone_label: 'Phone', site: 'Site', follow: 'Follow us',
    foot_claim: 'Boutique property manager in Turin, since 2014.',
    rights: 'All rights reserved', vat_label: 'Tax code/VAT no.',
    meta_home: 'EasyGuest, boutique property manager in Turin since 2014: selected apartments in the centre, looked after in person.',
    meta_owners: 'Let EasyGuest look after your apartment in Turin: management, promotion, guest welcome and cleaning, handled in person since 2014.',
  },
} as const;

/** "Perché EasyGuest" in home */
export const WHY: { t: T; d: T }[] = [
  { t: { it: 'Una selezione ristretta', en: 'A select portfolio' },
    d: { it: 'Gestiamo un numero limitato di case nel centro di Torino, scelte una per una. Conosciamo ognuna nei dettagli e sistemiamo le cose prima che un ospite debba chiederle.',
         en: 'We manage a limited number of homes in central Turin, each one hand‑picked. We know every one in detail and sort things out before a guest has to ask.' } },
  { t: { it: 'Seguiti di persona', en: 'Looked after in person' },
    d: { it: 'Visitiamo, prepariamo e controlliamo ogni appartamento noi stessi. Quando scrivi o chiami, ti risponde chi conosce la casa.',
         en: 'We visit, prepare and check every apartment ourselves. When you write or call, you talk to someone who knows the place.' } },
  { t: { it: 'Tra i primi a Torino', en: 'Among the first in Turin' },
    d: { it: 'Accogliamo ospiti dal 2014, quando gli affitti brevi in città erano agli inizi. In oltre dieci anni abbiamo imparato cosa rende facile un soggiorno. E come districarci tra le innumerevoli incombenze burocratiche.',
         en: 'We have welcomed guests since 2014, when short stays in the city were just getting started. Over ten years we have learned what makes a stay easy. And how to navigate the many administrative requirements.' } },
  { t: { it: 'Accoglienza su misura', en: 'Hospitality on request' },
    d: { it: 'Accoglienza di persona, consigli sulla città e, su richiesta, guida turistica, baby sitter o chef a domicilio.',
         en: 'A personal welcome, tips on the city and, on request, a private guide, babysitter or chef at home.' } },
];

/** Pagina proprietari */
export const OWNER = {
  benefits: [
    { t: { it: 'Maggiori guadagni', en: 'Higher returns' },
      d: { it: 'La redditività cresce rispetto all’affitto tradizionale, con incassi garantiti, pagamenti anticipati e senza costi fissi.', en: 'Better returns than a traditional lease, with guaranteed income, advance payments and no fixed costs.' } },
    { t: { it: 'Zero problemi', en: 'No hassle' },
      d: { it: 'Pensiamo a tutto noi: promozione, gestione prenotazioni, accoglienza, pulizia, biancheria, incombenze burocratiche, legali, fiscali e rispondiamo ad ogni esigenza degli ospiti.', en: 'We handle everything: promotion, booking management, check-in, cleaning, linen, and administrative, legal and tax requirements. We also respond to every guest request.' } },
    { t: { it: 'Massima flessibilità', en: 'Full flexibility' },
      d: { it: 'Affitti brevi e senza vincoli. Se decidi di vendere o di usare la casa per alcuni periodi, resta sempre a tua disposizione.', en: 'Short stays with no lock‑in. If you want to sell or use your home at certain times, it is always available to you.' } },
  ],
  steps: [
    { t: { it: 'Analisi di mercato', en: 'Market analysis' }, d: { it: 'Valutiamo la casa e il prezzo giusto, lo monitoriamo costantemente aggiornandolo in base agli eventi turistici.', en: 'We assess your home and set the right price. We monitor it regularly and adjust it based on events that draw visitors to the city.' } },
    { t: { it: 'Allestimento e foto', en: 'Styling and photos' }, d: { it: 'Consigli su arredi e accessori, servizio fotografico professionale.', en: 'Advice on furnishing and accessories, plus a professional photo shoot.' } },
    { t: { it: 'Annuncio e promozione', en: 'Listing and promotion' }, d: { it: 'Annuncio multilingua sui principali canali di booking e promozione diretta.', en: 'Multilingual listings on the main booking channels and direct promotion.' } },
    { t: { it: 'Ospiti e manutenzione', en: 'Guests and upkeep' }, d: { it: 'Selezione degli ospiti, accoglienza, pulizie e piccola manutenzione.', en: 'Guest screening, welcome, cleaning and minor maintenance.' } },
  ],
  guestServices: {
    it: ['Risposte in tempo reale a richieste e prenotazioni', 'Accoglienza di persona e informazioni su eventi in città', 'Pulizia, cambio biancheria e kit di cortesia'],
    en: ['Real‑time answers to questions and bookings', 'In-person welcome and information on local events', 'Cleaning, fresh linen and complimentary toiletries'],
  },
};

/**
 * Recensioni in home, dalla più recente. Il testo resta nella lingua originale dell'ospite.
 * date: 'AAAA-MM' (mese del soggiorno); from: provenienza, se nota.
 */
export const REVIEWS: { q: string; who: string; date?: string; from?: T; lang: string }[] = [
  { who: 'Lina', date: '2026-11', lang: 'IT',
    q: "L’appartamento è bellissimo e rispecchia perfettamente le foto dell’annuncio. Eravamo in 6 e siamo stati molto comodi. È caldo, accogliente e dotato di tutte le comodità necessarie per un soggiorno piacevole :)\n\nCristina è stata molto gentile e disponibile, sempre tempestiva nelle comunicazioni sia prima che durante il soggiorno. La ringraziamo anche per essersi adattata alle nostre esigenze per quanto riguarda gli orari di check-in e check-out.\n\nSe dovessi tornare in zona, la ricontatterei sicuramente!" },
  { who: 'Dani', date: '2026-06', lang: 'EN',
    q: 'Stunning place more beautiful than the photos can show. Also a very cool building with an old school elevator. Short walk to public transport. Cristina was helpful and thorough with the instructions on check-in. Highly recommend.' },
  { who: 'Jory', date: '2026-03', from: { it: 'Palo Alto, California', en: 'Palo Alto, California' }, lang: 'EN',
    q: "- the place was as good or better than the photos\n- our standards for cleanliness are high and were easily met or exceeded\n- host was extremely responsive... much faster than promised response time\n- bedrooms are quiet and easy to make dark... great for quality sleep!\n- in the upper floor bedroom i was surprised to espy a view of the alps!\n- plenty of HVAC flexibility between radiators and mini-splits\n- we enjoyed the stairs, but the elevator was also adorable+smooth\n- washer & dryer worked perfectly with generous sized drying rack\n- worth figuring out espresso machine (coffee provided when we visited :)" },
  { who: 'John', date: '2026-11', lang: 'EN',
    q: 'The location is the best thing about this apartment. It’s in the city plaza of the Turin government. Many events take place here. And it’s during the day, so at night it’s relatively quiet. Christina and Easy Guest were always responsive on the app.\nI was there for 32 days. Extended stay. So many wonderful restaurants from 5 meters away! Beautiful shopping via 10 meters away with a protected shopping experience for several hundred meters.' },
  { who: 'Bige', date: '2026-11', lang: 'EN',
    q: "My son and me dreamt about owning the house, that's all I'll tell ☺️ I certainly will stay here when I get back to Torino, the host was very understanding and careful, thanks for everything!" },
  { who: 'Malvina & Maxime', date: '2022-03', lang: 'EN',
    q: 'The flat is worth every single cent you pay for it. The kitchen is well equipped, the flat is cozy and very central and the host is very responsive. The flat is also very child friendly: there is a crib, toys and high chair. We enjoyed immensely the stay and we cannot recommend it enough.' },
  { who: 'Monique', date: '2021-10', lang: 'EN',
    q: 'Absolutely fantastic location, central to everything! Great hosts, super easy check-in…. Don’t waste your time looking any further — book this place!' },
  { who: 'Lorenza', date: '2020-10', lang: 'IT',
    q: 'Posizione perfetta tra baretti e ristoranti a breve distanza dal Centro. Spazi ampi e luminosi. Calda atmosfera di una casa della borghesia piemontese. Bello!' },
  { who: 'Thomas', date: '2020-02', lang: 'EN',
    q: 'Highly recommended, very conveniently located, brilliant combination between modern and old, very nice host and straight forward check-in/out' },
  { who: 'Alain', from: { it: 'Svizzera', en: 'Switzerland' }, lang: 'FR',
    q: 'Appartement sublime et immense. Cadre magnifique et calme. Accueil avec une bouteille de très bon vin. On y reviendra.' },
];

export const CONTACT = {
  email: 'cristina@easyguest.it',
  phone: '+39 391 352 7982',
  instagram: 'https://www.instagram.com/easyguest_torino/',
  instagramHandle: '@easyguest_torino',
};

/** Dati fiscali nel piè di pagina (obbligatori sul sito di un'attività) */
export const COMPANY = { name: 'OM-EasyGuest s.a.s.', vat: '11267270012' };
