/* ===== Prototype app: routing, two design directions, IT/EN ===== */
const S = { dir: 'a', page: 'home', slug: 'terrazza-sui-tetti', lang: 'it',
  zone: 'all', guests: 0, feats: [], sort: 'rec', sideOpen: false, menu: false };
try { const l = localStorage.getItem('eg-lang'); if (l === 'it' || l === 'en') S.lang = l; } catch (e) {}

const $ = (s, r = document) => r.querySelector(s);
const L = o => (o && typeof o === 'object' && 'it' in o) ? o[S.lang] : o;
const t = k => T[k][S.lang];
const tx = (it, en) => S.lang === 'it' ? it : en;
const byId = id => APTS.find(a => a.id === id) || APTS[0];
const cover = a => `img/c-${a.id}.jpg`;
const gal = a => Array.from({ length: a.imgs }, (_, i) => `img/g-${a.id}-${String(i).padStart(2, '0')}.jpg`);
const zoneCount = z => APTS.filter(a => a.zone === z).length;
const pl = (n, one, many) => `${n} ${n === 1 ? t(one) : t(many)}`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const href = (page, slug) => `#${S.dir}-${page}${page === 'scheda' ? '-' + (slug || S.slug) : ''}`;
const PHONE = '+39 348 262 9088', MAIL = 'cristina@easyguest.it';

const IC = {
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 4.6a3 3 0 0 1 0 6"/><path d="M18 14.6c2 .6 3.2 2.4 3.2 5"/>',
  bed: '<path d="M3 18V6"/><path d="M3 13h18v5"/><path d="M21 13v-1.5A3.5 3.5 0 0 0 17.5 8H11v5"/><circle cx="7" cy="10.5" r="1.7"/>',
  bath: '<path d="M4 12h16v2.5A4.5 4.5 0 0 1 15.5 19h-7A4.5 4.5 0 0 1 4 14.5z"/><path d="M6.5 12V6.2a2.2 2.2 0 0 1 4-1.2"/><path d="M7 19l-1 2M17 19l1 2"/>',
  lift: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 9.5l3-3 3 3M9 14.5l3 3 3-3"/>',
  car: '<path d="M4 16v-3.5L6.2 7h11.6L20 12.5V16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="M4 12.5h16"/><circle cx="7.5" cy="14.5" r=".8"/><circle cx="16.5" cy="14.5" r=".8"/><path d="M6 17v2M18 17v2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  snow: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="M9.5 4.5L12 6.5l2.5-2M9.5 19.5L12 17.5l2.5 2"/>',
  desk: '<path d="M3 10h18M5 10v10M19 10v10M14 10v5h5"/><path d="M8 10V5h8v5"/>',
  dish: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8h16"/><circle cx="12" cy="14.5" r="3.5"/><path d="M7 5.5h1"/>',
  wash: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13" r="4.5"/><path d="M7 6h2"/>',
  wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r=".9"/>',
  tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',
  pan: '<path d="M3 11h13v2.5A5.5 5.5 0 0 1 10.5 19h-2A5.5 5.5 0 0 1 3 13.5z"/><path d="M16 12h5M7.5 4v4M11.5 4v4"/>',
  view: '<path d="M12 2.5l-1.6 7h3.2z"/><path d="M9 9.5h6v10.5H9z"/><path d="M4 20h16"/><path d="M10.5 13h3"/>',
  leaf: '<path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14z"/><path d="M5 19l8-8"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16.5 6.5l3 3"/>',
  home: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>',
  pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  trend: '<path d="M4 17l6-6 4 4 6-7"/><path d="M14 8h6v6"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  swap: '<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
};
const ico = (n, cls = 'ico') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ''}</svg>`;

const HL_DESC = {
  view: { it: 'La Mole Antonelliana davanti a casa.', en: 'The Mole Antonelliana right in front of you.' },
  terrace: { it: 'Spazio all’aperto per colazioni e cene.', en: 'Outdoor space for breakfast and dinner.' },
  parking: { it: 'Niente giri a vuoto per parcheggiare in centro.', en: 'No circling the centre looking for parking.' },
  garden: { it: 'Un angolo verde e silenzioso in pieno centro.', en: 'A quiet green corner in the middle of town.' },
  lift: { it: 'Comodo con valigie e passeggini.', en: 'Easy with suitcases and strollers.' },
  workspace: { it: 'Una scrivania vera per lavorare da remoto.', en: 'A proper desk for remote work.' },
  ac: { it: 'Fresco anche in piena estate.', en: 'Cool even in midsummer.' },
  balcony: { it: 'Un po’ d’aria la sera.', en: 'A breath of fresh air in the evening.' },
};
const highlights = a => {
  const h = HIGHLIGHT_ORDER.filter(k => a.feats.includes(k)).slice(0, 3)
    .map(k => ({ icon: FEATS[k].icon, t: L(FEATS[k]), d: L(HL_DESC[k]) }));
  if (h.length < 3) h.push({ icon: 'clock', t: tx('Check‑in a qualunque ora', 'Check‑in at any hour'), d: tx('Ti accogliamo quando arrivi, di giorno o di notte.', 'We welcome you whenever you arrive, day or night.') });
  return h;
};
const badgeFeat = a => ['view', 'parking', 'terrace', 'garden'].find(k => a.feats.includes(k));

function filtered() {
  let r = APTS.filter(a => (S.zone === 'all' || a.zone === S.zone) && a.guests >= S.guests &&
    S.feats.every(f => f === 'outdoor' ? ['terrace', 'balcony', 'garden'].some(x => a.feats.includes(x)) : a.feats.includes(f)));
  if (S.sort === 'more') r = [...r].sort((x, y) => y.guests - x.guests);
  if (S.sort === 'less') r = [...r].sort((x, y) => x.guests - y.guests);
  return r;
}
function related(a) {
  const same = APTS.filter(x => x.zone === a.zone && x.id !== a.id);
  const rest = APTS.filter(x => x.zone !== a.zone && x.id !== a.id);
  return [...same, ...rest].slice(0, 3);
}
const bookForm = (cls, a) => `
  <form class="${cls}" id="book" novalidate>
    ${cls === 'a-book' ? `<p class="eyebrow">${t('check')}</p><h3>${tx('Quando vuoi venire a Torino?', 'When are you coming to Turin?')}</h3>` : `<h3>${tx('Prenota direttamente con noi', 'Book directly with us')}</h3>`}
    ${cls === 'a-book' ? `
      <div class="row"><label for="bk-in">${t('checkin')}<input id="bk-in" type="date"></label><label for="bk-out">${t('checkout')}<input id="bk-out" type="date"></label></div>
      <label for="bk-g">${t('n_guests')}<select id="bk-g">${Array.from({ length: a.guests }, (_, i) => `<option>${i + 1}</option>`).join('')}</select></label>`
    : `<div class="flds"><label for="bk-in">${t('checkin')}<input id="bk-in" type="date"></label><label for="bk-out">${t('checkout')}<input id="bk-out" type="date"></label>
      <label class="full" for="bk-g">${t('n_guests')}<select id="bk-g">${Array.from({ length: a.guests }, (_, i) => `<option>${i + 1} ${i ? t('guests') : t('guest1')}</option>`).join('')}</select></label></div>`}
    <button class="btn ${cls === 'a-book' ? 'btn-solid' : 'btn-pri'}" type="submit">${t('check')}</button>
    <p class="proto-msg" hidden>${t('proto_form')}</p>
    <button class="btn ${cls === 'a-book' ? 'btn-line' : 'btn-ghost'}" type="button" data-act="write">${t('write')}</button>
    <p class="ph">${t('phone_label')}: <b>${PHONE}</b><br>${tx('Max', 'Up to')} ${a.guests} ${t('guests')} · CIN ${a.cin}</p>
  </form>`;

/* =================== A · PORTICI =================== */
const A = {};
A.head = () => `
  <header class="a-head ${S.menu ? 'nav-open' : ''}"><div class="wrap">
    <a class="a-logo" href="${href('home')}" aria-label="EasyGuest home"><img src="img/logo-badge.svg" alt="EasyGuest"></a>
    <nav class="a-nav" aria-label="Principale">
      <a href="${href('elenco')}" ${S.page !== 'home' ? 'aria-current="page"' : ''}>${t('nav_apts')}</a>
      <a href="#" data-scroll="owners">${t('nav_owners')}</a>
      <a href="#" data-scroll="about">${t('nav_about')}</a>
      <a href="#" data-scroll="contact">${t('nav_contact')}</a>
    </nav>
    <div class="a-lang" role="group" aria-label="Lingua">
      <button type="button" data-lang="it" aria-pressed="${S.lang === 'it'}">IT</button>
      <button type="button" data-lang="en" aria-pressed="${S.lang === 'en'}">EN</button>
    </div>
    <a class="btn btn-line" href="#" data-scroll="owners">${t('cta_owner')}</a>
    <button type="button" class="menu-btn" data-act="menu" aria-expanded="${S.menu}">Menu</button>
  </div></header>`;
A.meta = a => `<span>${pl(a.guests, 'guest1', 'guests')}</span><span>${pl(a.beds, 'bedroom1', 'bedrooms')}</span><span>${pl(a.baths, 'bath1', 'baths')}</span>`;
A.card = a => {
  const b = badgeFeat(a);
  return `<a class="a-card" href="${href('scheda', a.id)}">
    <div class="arch"><img src="${cover(a)}" alt="${esc(L(a.name))}" loading="lazy"></div>
    <div><p class="z">${L(ZONES[a.zone])}</p><h3>${esc(L(a.name))}</h3><p class="tg">${esc(L(a.tag))}</p></div>
    <p class="m">${A.meta(a)}${b ? `<span class="a-pill">${L(FEATS[b])}</span>` : ''}</p>
  </a>`;
};
A.foot = () => `
  <footer class="a-foot" id="contact"><div class="wrap">
    <div><img src="img/logo-wordmark-white.svg" alt="EasyGuest">
      <p class="big">${tx('Scrivici per una casa, una data o una domanda qualsiasi.', 'Write to us about a home, a date or anything else.')}</p>
      <p style="margin-top:14px"><span class="sel">${MAIL}</span><br><span class="sel">${PHONE}</span></p></div>
    <div><h4>${t('nav_apts')}</h4>${Object.keys(ZONES).map(z => `<a href="#" data-zone-go="${z}">${L(ZONES[z])}</a>`).join('')}</div>
    <div><h4>EasyGuest</h4><a href="#" data-scroll="owners">${t('nav_owners')}</a><a href="#" data-scroll="about">${t('nav_about')}</a><a href="https://www.facebook.com/EasyGuest/" target="_blank" rel="noopener">Facebook</a></div>
    <div class="base"><span>© 2026 EasyGuest · Torino</span><span>${t('piemonte')}</span></div>
  </div></footer>`;

A.home = () => {
  const feat = ['the-heritage', 'terrazza-sui-tetti', 'maison-chic'].map(byId);
  return `${A.head()}
  <section class="a-hero"><div class="wrap">
    <div>
      <p class="eyebrow">${tx('Property manager boutique · Torino, dal 2015', 'Boutique property manager · Turin, since 2015')}</p>
      <h1>${tx('Case scelte a Torino, <em>seguite una per una</em>', 'Hand‑picked homes in Turin, <em>each one cared for in person</em>')}</h1>
      <p class="lead">${tx('EasyGuest è un property manager boutique torinese, tra i primi in città. Dal 2015 scegliamo e seguiamo di persona diciassette appartamenti in centro, e accogliamo gli ospiti a qualunque ora.', 'EasyGuest is a boutique property manager in Turin, one of the first in the city. Since 2015 we have chosen and personally looked after seventeen apartments in the centre, and we welcome guests at any hour.')}</p>
      <div class="ctas"><a class="btn btn-solid" href="${href('elenco')}">${tx('Scopri gli appartamenti', 'Browse apartments')} ${ico('arrow')}</a><a class="btn btn-line" href="#" data-scroll="owners">${tx('Hai una casa a Torino?', 'Own a home in Turin?')}</a></div>
    </div>
    <figure><div class="arch"><img src="img/hero-mole.jpg" alt="${tx('Terrazza con vista sulla Mole Antonelliana', 'Terrace facing the Mole Antonelliana')}"></div>
      <figcaption><span>La Terrazza sui Tetti · Via Po 38</span><span>${tx('vista sulla Mole', 'view of the Mole')}</span></figcaption></figure>
  </div></section>
  <section class="a-facts"><div class="wrap">
    <div><span class="n">${APTS.length}</span><span class="t">${tx('appartamenti, seguiti uno per uno', 'apartments, each one followed closely')}</span></div>
    <div><span class="n">${Object.keys(ZONES).length}</span><span class="t">${tx('quartieri del centro', 'central districts')}</span></div>
    <div><span class="n">24/7</span><span class="t">${tx('reperibilità per gli ospiti', 'on call for guests')}</span></div>
    <div><span class="n">2015</span><span class="t">${tx('tra i primi a Torino', 'among the first in Turin')}</span></div>
  </div></section>

  <section class="a-sec a-whysec"><div class="wrap">
    <div class="a-why-intro"><p class="eyebrow">${tx('Perché EasyGuest', 'Why EasyGuest')}</p><h2>${tx('Boutique, <em>per scelta</em>', 'Boutique, <em>by choice</em>')}</h2></div>
    <div class="a-why">${WHY.map(w => `<div><h3>${L(w.t)}</h3><p>${L(w.d)}</p></div>`).join('')}</div>
  </div></section>

  <section class="a-sec" style="padding-top:0"><div class="wrap">
    <div class="a-sec-head"><div><p class="eyebrow">${tx('Due modi di lavorare con noi', 'Two ways to work with us')}</p><h2>${tx('Ospiti e proprietari, la stessa cura', 'Guests and owners, the same care')}</h2></div></div>
    <div class="a-doors">
      <a class="a-door" href="${href('elenco')}"><div class="arch"><img src="img/g-terrazza-sui-tetti-00.jpg" alt="" loading="lazy"></div>
        <div><p class="eyebrow">${tx('Per chi viaggia', 'For travellers')}</p><h3>${tx('Trova la casa giusta per il tuo soggiorno', 'Find the right home for your stay')}</h3>
        <p>${tx('Da 4 a 10 posti letto, con cucina, Wi‑Fi e qualcuno che risponde sempre.', 'From 4 to 10 guests, with a kitchen, Wi‑Fi and someone who always picks up.')}</p><span class="lnk go">${tx('Vedi gli appartamenti', 'See the apartments')}</span></div></a>
      <a class="a-door" href="#" data-scroll="owners"><div class="arch"><img src="img/c-my-home-turin.jpg" alt="" loading="lazy"></div>
        <div><p class="eyebrow">${tx('Per chi ha una casa', 'For homeowners')}</p><h3>${tx('Fai rendere il tuo appartamento senza pensieri', 'Let your apartment earn, without the hassle')}</h3>
        <p>${tx('Ci occupiamo di tutto, dalle foto alle pulizie. La casa resta sempre a tua disposizione.', 'We handle everything from photos to cleaning. Your home stays available to you.')}</p><span class="lnk go">${tx('Scopri la formula', 'How it works')}</span></div></a>
    </div>
  </div></section>

  <section class="a-sec" style="padding-top:0"><div class="wrap">
    <div class="a-sec-head"><div><p class="eyebrow">${tx('In evidenza', 'Featured')}</p><h2>${tx('Tre case da cui iniziare', 'Three homes to start with')}</h2></div><a class="lnk" href="${href('elenco')}">${t('see_all')} (${APTS.length})</a></div>
    <div class="a-grid">${feat.map(A.card).join('')}</div>
  </div></section>

  <section class="a-sec" style="padding-top:0"><div class="wrap">
    <div class="a-sec-head"><div><p class="eyebrow">${tx('Quartieri', 'Districts')}</p><h2>${tx('Scegli da dove partire', 'Pick your corner of Turin')}</h2></div></div>
    <div class="a-zones">${Object.keys(ZONES).map(z => `<a class="a-zone" href="#" data-zone-go="${z}"><span class="disp">${L(ZONES[z])}</span><p>${L(ZONES[z].d)}</p><span class="c">${pl(zoneCount(z), 'home1', 'homes')}</span></a>`).join('')}</div>
  </div></section>

  <section class="a-sec a-owners" id="owners"><div class="wrap">
    <p class="eyebrow">${tx('La formula EasyGuest', 'The EasyGuest formula')}</p>
    <h2 style="font-size:clamp(36px,5vw,68px);line-height:1;margin-top:12px;max-width:16em">${tx('Hai una casa a Torino? <em style="color:var(--a-ochre)">Pensiamo a tutto noi.</em>', 'Own a home in Turin? <em style="color:var(--a-ochre)">We take care of everything.</em>')}</h2>
    <p class="lead">${tx('Dal 2015 gestiamo appartamenti per conto dei proprietari. Lavoriamo con un numero limitato di case e ognuna riceve la stessa attenzione, dalla promozione alle prenotazioni, dall’accoglienza alle pulizie e alla piccola manutenzione.', 'Since 2015 we have managed apartments on behalf of their owners. We work with a limited number of homes and each one gets the same attention, from promotion and bookings to welcoming guests, cleaning and minor maintenance.')}</p>
    <div class="a-ben">${OWNER.benefits.map(b => `<div><h3>${L(b.t)}</h3><p>${L(b.d)}</p></div>`).join('')}</div>
    <p class="eyebrow" style="margin-top:64px">${tx('Come funziona', 'How it works')}</p>
    <ol class="a-steps" style="margin-top:20px">${OWNER.steps.map(s => `<li><b>${L(s.t)}</b><span>${L(s.d)}</span></li>`).join('')}</ol>
    <div class="ctas"><a class="btn btn-ochre" href="#" data-act="write">${tx('Parliamo della tua casa', 'Tell us about your home')} ${ico('arrow')}</a><small>${tx('oppure chiama', 'or call')} ${PHONE}</small></div>
  </div></section>

  <section class="a-sec a-about" id="about"><div class="wrap">
    <div><p class="eyebrow">${t('nav_about')}</p><h2>${tx('Cristina, <em>di casa a Torino</em>', 'Cristina, <em>at home in Turin</em>')}</h2></div>
    <div class="txt">
      <p>${tx('Cristina Rondolino si è laureata in Cinema, ha organizzato eventi come il viaggio della fiamma olimpica di Torino 2006 e ha fatto il giro del mondo in quindici mesi. Nel 2015 ha fondato EasyGuest, tra le prime realtà di affitti brevi in città, e da allora segue di persona ogni casa e ogni ospite.', 'Cristina Rondolino studied Cinema, organised events such as the Torino 2006 Olympic Torch Relay and spent fifteen months travelling around the world. In 2015 she founded EasyGuest, one of the first short‑stay operators in the city, and she has personally looked after every home and every guest ever since.')}</p>
      <ul>${L(OWNER.guestServices).map(s => `<li>${s}</li>`).join('')}</ul>
    </div>
  </div></section>

  <section class="a-sec" style="padding-top:0"><div class="wrap">
    <div class="a-sec-head"><div><p class="eyebrow">${tx('Dicono di noi', 'What guests say')}</p><h2>${tx('Cosa dicono gli ospiti', 'What guests say')}</h2></div></div>
    <div class="a-revs one">${REVIEWS.map(r => `<figure class="a-rev" style="margin:0"><q>${esc(L(r.q))}</q><figcaption class="who"><b>${r.who}</b> · ${L(r.from)}<span class="lg" title="${t('original')}">${r.lang}</span></figcaption></figure>`).join('')}<p class="proto-msg">${t('rev_note')}</p></div>
  </div></section>
  ${A.foot()}`;
};

A.elenco = () => {
  const r = filtered();
  return `${A.head()}
  <section class="a-list-head"><div class="wrap">
    <p class="eyebrow">${tx('Appartamenti a Torino', 'Apartments in Turin')}</p>
    <h1>${tx('Le nostre case <em>a Torino</em>', 'Our homes <em>in Turin</em>')}</h1>
  </div></section>
  <div class="a-filters"><div class="wrap">
    <div class="a-ztabs" role="group" aria-label="${t('zone')}">
      <button type="button" data-zone="all" aria-pressed="${S.zone === 'all'}">${t('all')}<sup>${APTS.length}</sup></button>
      ${Object.keys(ZONES).map(z => `<button type="button" data-zone="${z}" aria-pressed="${S.zone === z}">${L(ZONES[z])}<sup>${zoneCount(z)}</sup></button>`).join('')}
    </div>
    <div class="a-gsel"><span>${t('n_guests')}</span><div class="seg2" role="group" aria-label="${t('n_guests')}">
      ${[0, 4, 6, 8].map(g => `<button type="button" data-g="${g}" aria-pressed="${S.guests === g}">${g ? g + '+' : t('any')}</button>`).join('')}
    </div></div>
  </div></div>
  <div class="wrap">
    <p class="a-count">${pl(r.length, 'result1', 'results')}${S.zone !== 'all' ? ` · ${L(ZONES[S.zone])}` : ''}${S.zone !== 'all' ? ` — ${L(ZONES[S.zone].d)}` : ''}</p>
    ${r.length ? `<div class="a-grid">${r.map(A.card).join('')}</div>` : `<p class="a-empty">${t('none')} <a class="lnk" href="#" data-act="reset" style="font-style:normal;font-size:16px">${t('reset')}</a></p>`}
  </div>
  <div style="height:96px"></div>
  ${A.foot()}`;
};

A.scheda = () => {
  const a = byId(S.slug), g = gal(a);
  return `${A.head()}
  <div class="wrap">
    <p class="a-crumb"><a href="${href('elenco')}">${t('nav_apts')}</a> / <a href="#" data-zone-go="${a.zone}">${L(ZONES[a.zone])}</a></p>
    <div class="a-dhead"><div><h1>${esc(L(a.name))}</h1><p class="tg">${esc(L(a.tag))}</p></div>
      <p class="addr">${a.addr ? esc(a.addr) + '<br>' : ''}Torino · ${L(ZONES[a.zone])}</p></div>
    <div class="a-gal">
      ${g.slice(0, 5).map((src, i) => `<button type="button" class="${i === 0 ? 'main' : ''}" data-lbi="${i}" aria-label="${t('all_photos')} ${i + 1}"><img src="${src}" alt="" ${i ? 'loading="lazy"' : ''}>${i === 4 || (i === g.length - 1 && i < 4) ? `<span class="more">${t('all_photos')} · ${g.length}</span>` : ''}</button>`).join('')}
    </div>
    <div class="a-body">
      <div>
        <div class="a-kf">
          <div><div class="n">${a.guests}</div><div class="t">${t('guests')}</div></div>
          <div><div class="n">${a.beds}</div><div class="t">${a.beds === 1 ? t('bedroom1') : t('bedrooms')}</div></div>
          <div><div class="n">${a.baths}</div><div class="t">${a.baths === 1 ? t('bath1') : t('baths')}</div></div>
          <div><div class="n">${a.sqm ? a.sqm : (a.feats.includes('lift') ? tx('Sì', 'Yes') : 'No')}</div><div class="t">${a.sqm ? 'mq' : tx('ascensore', 'lift')}</div></div>
        </div>
        <p class="a-desc">${esc(L(a.desc))}</p>
        <div class="a-blk"><h2>${t('services')}</h2><ul class="a-svc">${a.feats.map(f => `<li>${ico(FEATS[f].icon)}${L(FEATS[f])}</li>`).join('')}<li>${ico('clock')}${tx('Check‑in a qualunque ora', 'Check‑in at any hour')}</li><li>${ico('key')}${tx('Biancheria e kit di benvenuto', 'Linen and welcome kit')}</li></ul></div>
        <div class="a-blk a-zonebox"><p class="eyebrow">${t('the_zone')}</p><p class="disp">${L(ZONES[a.zone])}</p><p>${L(ZONES[a.zone].d)}</p></div>
        <div class="a-blk a-codes"><p class="eyebrow">${t('codes')}</p><p>CIN <code>${a.cin}</code> · CIR <code>${a.cir}</code></p><p>${t('codes_note')}</p></div>
      </div>
      ${bookForm('a-book', a)}
    </div>
    <div class="a-sec-head" style="margin-top:0"><div><p class="eyebrow">${t('more_in_zone')}</p><h2>${tx('Potrebbero piacerti anche', 'You might also like')}</h2></div></div>
    <div class="a-grid">${related(a).map(A.card).join('')}</div>
    <div style="height:96px"></div>
  </div>
  ${A.foot()}`;
};

/* =================== B · CORTILE =================== */
const B = {};
B.head = () => `
  <header class="b-head ${S.menu ? 'nav-open' : ''}"><div class="wrap">
    <a class="b-logo" href="${href('home')}" aria-label="EasyGuest home"><img src="img/logo-wordmark.svg" alt="EasyGuest"></a>
    <nav class="b-nav" aria-label="Principale">
      <a href="${href('elenco')}" ${S.page !== 'home' ? 'aria-current="page"' : ''}>${t('nav_apts')}</a>
      <a href="#" data-scroll="owners">${t('nav_owners')}</a>
      <a href="#" data-scroll="about">${t('nav_about')}</a>
      <a href="#" data-scroll="contact">${t('nav_contact')}</a>
    </nav>
    <div class="b-right">
      <div class="b-lang" role="group" aria-label="Lingua"><button type="button" data-lang="it" aria-pressed="${S.lang === 'it'}">IT</button><button type="button" data-lang="en" aria-pressed="${S.lang === 'en'}">EN</button></div>
      <a class="btn btn-ghost" href="#" data-scroll="owners">${t('cta_owner')}</a>
      <button type="button" class="menu-btn" data-act="menu" aria-expanded="${S.menu}">Menu</button>
    </div>
  </div></header>`;
B.meta = a => `<span>${ico('users')}${a.guests}</span><span>${ico('bed')}${a.beds}</span><span>${ico('bath')}${a.baths}</span>`;
B.card = a => {
  const b = badgeFeat(a);
  return `<a class="b-card" href="${href('scheda', a.id)}">
    <div class="ph"><img src="${cover(a)}" alt="${esc(L(a.name))}" loading="lazy">${b ? `<span class="badge">${ico(FEATS[b].icon)}${L(FEATS[b])}</span>` : ''}</div>
    <h3>${esc(L(a.name))}</h3><p class="z">${L(ZONES[a.zone])}${a.addr ? ' · ' + esc(a.addr) : ''}</p>
    <div class="b-meta" aria-label="${pl(a.guests, 'guest1', 'guests')}, ${pl(a.beds, 'bedroom1', 'bedrooms')}, ${pl(a.baths, 'bath1', 'baths')}">${B.meta(a)}</div>
  </a>`;
};
B.foot = () => `
  <footer class="b-foot" id="contact"><div class="wrap">
    <div><img src="img/logo-wordmark.svg" alt="EasyGuest"><p style="margin-top:14px;max-width:26em">${tx('Property manager boutique per affitti brevi nel centro di Torino, dal 2015.', 'Boutique short‑stay property manager in central Turin, since 2015.')}</p></div>
    <div><h4>${t('nav_apts')}</h4>${Object.keys(ZONES).map(z => `<a href="#" data-zone-go="${z}">${L(ZONES[z])}</a>`).join('')}</div>
    <div><h4>EasyGuest</h4><a href="#" data-scroll="owners">${t('nav_owners')}</a><a href="https://www.facebook.com/EasyGuest/" target="_blank" rel="noopener">Facebook</a></div>
    <div><h4>${t('nav_contact')}</h4><p class="sel">${MAIL}</p><p class="sel">${PHONE}</p></div>
    <div class="base"><span>© 2026 EasyGuest · Torino</span><span>${t('piemonte')}</span></div>
  </div></footer>`;
const optGuests = (sel, max = 10) => Array.from({ length: max }, (_, i) => `<option value="${i + 1}" ${sel === i + 1 ? 'selected' : ''}>${i + 1} ${i ? t('guests') : t('guest1')}</option>`).join('');

B.home = () => `${B.head()}
  <section class="b-hero"><div class="wrap">
    <div class="b-hero-img"><img src="img/hero-heritage.jpg" alt="${tx('Soggiorno di The Heritage', 'Living room at The Heritage')}">
      <div class="b-hero-txt"><h1>${tx('Il tuo appartamento nel centro di Torino', 'Your apartment in central Turin')}</h1>
      <p>${tx('Siamo un property manager boutique torinese, attivo dal 2015. Diciassette case in centro, seguite di persona, con check‑in a qualunque ora.', 'We are a boutique property manager in Turin, running since 2015. Seventeen homes in the centre, looked after in person, with check‑in at any hour.')}</p></div>
    </div>
    <form class="b-search" id="srch">
      <label for="s-zone">${t('zone')}<select id="s-zone"><option value="all">${t('all')}</option>${Object.keys(ZONES).map(z => `<option value="${z}">${L(ZONES[z])}</option>`).join('')}</select></label>
      <label for="s-in">${t('checkin')}<input id="s-in" type="date"></label>
      <label for="s-out">${t('checkout')}<input id="s-out" type="date"></label>
      <label for="s-g">${t('n_guests')}<select id="s-g">${optGuests(2)}</select></label>
      <button class="btn btn-pri" type="submit">${t('search')}</button>
    </form>
    <div class="b-trust">
      <div><span class="ic">${ico('home')}</span><span><b>${APTS.length} ${tx('case in centro', 'homes in the centre')}</b>${tx('scelte e seguite una per una', 'chosen and followed one by one')}</span></div>
      <div><span class="ic">${ico('key')}</span><span><b>${tx('Dal 2015', 'Since 2015')}</b>${tx('tra i primi a Torino', 'among the first in Turin')}</span></div>
      <div><span class="ic">${ico('chat')}</span><span><b>${tx('Ti risponde chi conosce la casa', 'You talk to someone who knows the home')}</b>${tx('su richieste e prenotazioni', 'for questions and bookings')}</span></div>
      <div><span class="ic">${ico('clock')}</span><span><b>${tx('Check‑in 24h', '24h check‑in')}</b>${tx('a qualunque orario', 'at any time')}</span></div>
    </div>
  </div></section>

  <section class="b-sec"><div class="wrap">
    <div class="b-sec-head"><div><p class="kicker">${tx('Appartamenti', 'Apartments')}</p><h2>${tx('Scelti per voi', 'Hand‑picked for you')}</h2></div><a class="b-more" href="${href('elenco')}">${t('see_all')} ${ico('arrow')}</a></div>
    <div class="b-grid c4">${APTS.slice(0, 8).map(B.card).join('')}</div>
  </div></section>

  <section class="b-sec" style="padding-top:0" id="about"><div class="wrap"><div class="b-about">
    <div class="b-about-img"><img src="img/g-the-heritage-03.jpg" alt="" loading="lazy"></div>
    <div><p class="kicker">${t('nav_about')}</p><h2>${tx('Un property manager boutique, a Torino dal 2015', 'A boutique property manager, in Turin since 2015')}</h2>
      <p class="lead">${tx('EasyGuest è nata nel 2015 da Cristina Rondolino, tra le prime realtà di affitti brevi in città. Abbiamo scelto di seguire un numero limitato di case, per occuparci di persona di ognuna e di ogni ospite.', 'Cristina Rondolino founded EasyGuest in 2015, one of the first short‑stay operators in the city. We chose to work with a limited number of homes, so we can look after each one, and every guest, in person.')}</p>
      <div class="b-why">${WHY.map(w => `<div><span class="ic">${ico(w.icon)}</span><span><b>${L(w.t)}</b><p>${L(w.d)}</p></span></div>`).join('')}</div>
    </div>
  </div></div></section>

  <section class="b-sec" style="padding-top:0"><div class="wrap">
    <div class="b-sec-head"><div><p class="kicker">${tx('Quartieri', 'Districts')}</p><h2>${tx('Esplora per zona', 'Explore by area')}</h2></div></div>
    <div class="b-chips">${Object.keys(ZONES).map(z => { const a = APTS.find(x => x.zone === z); return `<a class="b-chip" href="#" data-zone-go="${z}"><img src="${cover(a)}" alt="">${L(ZONES[z])}<span>${zoneCount(z)}</span></a>`; }).join('')}</div>
  </div></section>

  <section class="b-sec" style="padding-top:0" id="owners"><div class="wrap"><div class="b-owners">
    <div><p class="kicker">${t('nav_owners')}</p><h2>${tx('Il tuo appartamento rende di più, senza pensieri', 'Your apartment earns more, with no hassle')}</h2>
      <p class="lead">${tx('Dal 2015 gestiamo un numero limitato di case per conto dei proprietari. Ci occupiamo di promozione, prenotazioni, accoglienza, pulizie e piccola manutenzione, e la casa la seguiamo noi di persona.', 'Since 2015 we have managed a limited number of homes on behalf of their owners. We handle promotion, bookings, guest welcome, cleaning and minor maintenance, and we look after the home in person.')}</p>
      <div class="b-ben">${OWNER.benefits.map((b, i) => `<div><span class="ic">${ico(['trend', 'shield', 'swap'][i])}</span><span><b>${L(b.t)}</b><p>${L(b.d)}</p></span></div>`).join('')}</div>
      <div class="ctas"><a class="btn btn-sun" href="#" data-act="write">${tx('Richiedi una valutazione', 'Request an assessment')}</a></div>
    </div>
    <div><p class="kicker" style="margin-bottom:14px">${tx('Come funziona', 'How it works')}</p>
      <ol class="b-steps">${OWNER.steps.map(s => `<li><span><b>${L(s.t)}</b><span>${L(s.d)}</span></span></li>`).join('')}</ol></div>
  </div></div></section>

  <section class="b-sec" style="padding-top:0"><div class="wrap">
    <div class="b-sec-head"><div><p class="kicker">${tx('Recensioni', 'Reviews')}</p><h2>${tx('Cosa dicono gli ospiti', 'What guests say')}</h2></div></div>
    <div class="b-revs one">${REVIEWS.map(r => `<figure class="b-rev" style="margin:0"><q>${esc(L(r.q))}</q><figcaption class="who"><span class="av">${r.who[0]}</span><span class="nm">${r.who}<span>${L(r.from)}</span></span><span class="lg" title="${t('original')}">${r.lang}</span></figcaption></figure>`).join('')}<p class="proto-msg">${t('rev_note')}</p></div>
  </div></section>
  ${B.foot()}`;

B.elenco = () => {
  const r = filtered();
  const fopts = [['parking', FEATS.parking], ['lift', FEATS.lift], ['ac', FEATS.ac], ['outdoor', { it: 'Terrazza, balcone o giardino', en: 'Terrace, balcony or garden' }], ['dishwasher', FEATS.dishwasher], ['workspace', FEATS.workspace]];
  const fc = k => APTS.filter(a => k === 'outdoor' ? ['terrace', 'balcony', 'garden'].some(x => a.feats.includes(x)) : a.feats.includes(k)).length;
  return `${B.head()}
  <div class="wrap">
    <div class="b-list-head"><div><h1>${tx('Appartamenti a Torino', 'Apartments in Turin')}</h1><p>${tx('Case intere con cucina, nel centro della città', 'Entire homes with a kitchen, in the city centre')}</p></div></div>
    <div class="b-list">
      <aside class="b-side ${S.sideOpen ? 'open' : ''}" aria-label="Filtri">
        <div><h4>${t('zone')}</h4><fieldset>
          <label class="b-opt"><input type="radio" name="bz" value="all" ${S.zone === 'all' ? 'checked' : ''}>${t('all')}<span>${APTS.length}</span></label>
          ${Object.keys(ZONES).map(z => `<label class="b-opt"><input type="radio" name="bz" value="${z}" ${S.zone === z ? 'checked' : ''}>${L(ZONES[z])}<span>${zoneCount(z)}</span></label>`).join('')}
        </fieldset></div>
        <div><h4>${t('n_guests')} (${tx('minimo', 'at least')})</h4><div class="b-step"><button type="button" data-gstep="-1" aria-label="−" ${S.guests <= 0 ? 'disabled' : ''}>−</button><output>${S.guests || t('any')}</output><button type="button" data-gstep="1" aria-label="+" ${S.guests >= 10 ? 'disabled' : ''}>+</button></div></div>
        <div><h4>${t('services')}</h4><fieldset>${fopts.map(([k, o]) => `<label class="b-opt"><input type="checkbox" name="bf" value="${k}" ${S.feats.includes(k) ? 'checked' : ''}>${L(o)}<span>${fc(k)}</span></label>`).join('')}</fieldset></div>
        <button type="button" class="b-reset" data-act="reset">${t('reset')}</button>
      </aside>
      <div>
        <div class="b-bar"><span class="cnt">${pl(r.length, 'result1', 'results')}</span>
          <span style="display:flex;gap:8px;align-items:center"><button type="button" class="btn btn-ghost b-filtbtn" data-act="side" style="padding:8px 12px">${ico('filter')}${tx('Filtri', 'Filters')}${S.feats.length + (S.zone !== 'all') + (S.guests > 0) ? ' · ' + (S.feats.length + (S.zone !== 'all') + (S.guests > 0)) : ''}</button>
          <label class="sr" for="b-sort">${tx('Ordina', 'Sort')}</label><select id="b-sort"><option value="rec" ${S.sort === 'rec' ? 'selected' : ''}>${tx('Consigliati', 'Recommended')}</option><option value="more" ${S.sort === 'more' ? 'selected' : ''}>${tx('Più posti letto', 'Most guests')}</option><option value="less" ${S.sort === 'less' ? 'selected' : ''}>${tx('Meno posti letto', 'Fewest guests')}</option></select></span></div>
        ${r.length ? `<div class="b-grid">${r.map(B.card).join('')}</div>` : `<div class="b-empty"><b>${t('none')}</b><button type="button" class="btn btn-ghost" data-act="reset">${t('reset')}</button></div>`}
      </div>
    </div>
  </div>
  ${B.foot()}`;
};

B.scheda = () => {
  const a = byId(S.slug), g = gal(a);
  return `${B.head()}
  <div class="wrap">
    <a class="b-back" href="${href('elenco')}">${ico('back')}${t('nav_apts')}</a>
    <div class="b-dhead"><h1>${esc(L(a.name))}</h1>
      <p class="sub"><span>${L(ZONES[a.zone])}</span>${a.addr ? `<span class="dot"></span><span>${esc(a.addr)}</span>` : ''}<span class="dot"></span><span>${esc(L(a.tag))}</span></p></div>
    <div class="b-gal">
      ${g.slice(0, 5).map((src, i) => `<button type="button" class="${i === 0 ? 'main' : ''}" data-lbi="${i}" aria-label="${t('all_photos')} ${i + 1}"><img src="${src}" alt="" ${i ? 'loading="lazy"' : ''}></button>`).join('')}
      <button type="button" class="all" data-lbi="0">${ico('grid')}${t('all_photos')} (${g.length})</button>
    </div>
    <div class="b-body">
      <div>
        <div class="b-kf"><span>${ico('users')}${pl(a.guests, 'guest1', 'guests')}</span><span>${ico('bed')}${pl(a.beds, 'bedroom1', 'bedrooms')}</span><span>${ico('bath')}${pl(a.baths, 'bath1', 'baths')}</span>${a.sqm ? `<span>${ico('home')}${a.sqm} m²</span>` : ''}</div>
        <div class="b-hl">${highlights(a).map(h => `<div><span class="ic">${ico(h.icon)}</span><span><b>${h.t}</b><p>${h.d}</p></span></div>`).join('')}</div>
        <p class="b-desc">${esc(L(a.desc))}</p>
        <div class="b-blk"><h2>${t('services')}</h2><ul class="b-svc">${a.feats.map(f => `<li>${ico(FEATS[f].icon)}${L(FEATS[f])}</li>`).join('')}</ul></div>
        <div class="b-blk"><h2>${t('the_zone')}</h2><div class="b-zone"><span class="pin">${ico('pin')}</span><span><b>${L(ZONES[a.zone])}${a.addr ? ' · ' + esc(a.addr) : ''}</b><p>${L(ZONES[a.zone].d)}</p></span></div></div>
        <div class="b-blk" style="border-bottom:0"><h2>${t('codes')}</h2><div class="b-codes"><div>CIN<code>${a.cin}</code></div><div>CIR<code>${a.cir}</code></div></div><p>${t('codes_note')}</p></div>
      </div>
      ${bookForm('b-book', a)}
    </div>
    <div class="b-sec-head"><div><p class="kicker">${t('more_in_zone')}</p><h2>${tx('Potrebbero piacerti anche', 'You might also like')}</h2></div></div>
    <div class="b-grid">${related(a).map(B.card).join('')}</div>
  </div>
  ${B.foot()}
  <div class="b-mbar"><span><b>${esc(L(a.name))}</b><small>${pl(a.guests, 'guest1', 'guests')} · ${L(ZONES[a.zone])}</small></span><a class="btn btn-pri" href="#" data-act="tobook">${t('check')}</a></div>`;
};

/* =================== render & events =================== */
const NOTES = {
  a: '<b>A · Portici</b> Libre Bodoni, archi dei portici torinesi, giallo Torino',
  b: '<b>B · Cortile</b> ricerca in primo piano, card e filtri',
};
let pendingScroll = null;
function parseHash() {
  const m = location.hash.slice(1).match(/^(a|b)-(home|elenco|scheda)(?:-([a-z0-9-]+))?$/);
  if (m) { S.dir = m[1]; S.page = m[2]; if (m[3] && APTS.some(a => a.id === m[3])) S.slug = m[3]; }
}
function render(keepScroll) {
  const y = window.scrollY;
  if (!keepScroll) S.menu = false;
  const D = S.dir === 'a' ? A : B;
  const site = $('#site');
  site.className = S.dir === 'a' ? 'A' : 'B';
  document.body.classList.toggle('is-b', S.dir === 'b');
  document.body.classList.toggle('is-b-scheda', S.dir === 'b' && S.page === 'scheda');
  document.documentElement.lang = S.lang;
  site.innerHTML = D[S.page]();
  document.querySelectorAll('#dk-dir button').forEach(b => b.setAttribute('aria-pressed', b.dataset.dir === S.dir));
  document.querySelectorAll('#dk-page button').forEach(b => b.setAttribute('aria-pressed', b.dataset.page === S.page));
  document.querySelectorAll('#dk-lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === S.lang));
  $('#dk-note').innerHTML = NOTES[S.dir];
  if (pendingScroll) { const el = document.getElementById(pendingScroll); pendingScroll = null; if (el) { el.scrollIntoView(); return; } }
  window.scrollTo(0, keepScroll ? y : 0);
}
function go(page, slug) {
  const h = href(page, slug);
  if (location.hash === h) render(); else location.hash = h;
}
function setLang(l) { S.lang = l; try { localStorage.setItem('eg-lang', l); } catch (e) {} render(true); }

window.addEventListener('hashchange', () => { parseHash(); render(); });

document.querySelector('.dock').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.dir) { S.dir = b.dataset.dir; go(S.page); }
  if (b.dataset.page) { S.page = b.dataset.page; go(S.page); }
  if (b.dataset.lang) setLang(b.dataset.lang);
});

const site = $('#site');
site.addEventListener('click', e => {
  const el = e.target.closest('[data-lang],[data-scroll],[data-zone-go],[data-zone],[data-g],[data-gstep],[data-act],[data-lbi]');
  if (!el) return;
  const d = el.dataset;
  if (d.lang) return setLang(d.lang);
  if (d.scroll) {
    e.preventDefault(); if (S.menu) { S.menu = false; render(true); }
    if (S.page === 'home' || d.scroll === 'contact') { const t2 = document.getElementById(d.scroll); if (t2) t2.scrollIntoView(); return; }
    pendingScroll = d.scroll; go('home'); return;
  }
  if (d.zoneGo) { e.preventDefault(); S.zone = d.zoneGo; S.guests = 0; S.feats = []; go('elenco'); return; }
  if (d.zone) { S.zone = d.zone; render(true); return; }
  if (d.g !== undefined) { S.guests = +d.g; render(true); return; }
  if (d.gstep) { S.guests = Math.max(0, Math.min(10, S.guests + +d.gstep)); render(true); return; }
  if (d.lbi !== undefined) { openLb(+d.lbi); return; }
  if (d.act === 'reset') { e.preventDefault(); S.zone = 'all'; S.guests = 0; S.feats = []; render(true); return; }
  if (d.act === 'menu') { S.menu = !S.menu; render(true); return; }
  if (d.act === 'side') { S.sideOpen = !S.sideOpen; render(true); return; }
  if (d.act === 'tobook') { e.preventDefault(); const b = $('#book'); if (b) b.scrollIntoView(); return; }
  if (d.act === 'write') {
    e.preventDefault();
    const box = el.closest('form')?.querySelector('.proto-msg');
    const msg = tx(`Prototipo: qui si apre il modulo di contatto (nel sito attuale /richiesta-disponibilita). Contatti: ${MAIL} · ${PHONE}`, `Prototype: this opens the contact form. Contact: ${MAIL} · ${PHONE}`);
    if (box) { box.textContent = msg; box.hidden = false; } else { el.insertAdjacentHTML('afterend', `<p class="proto-msg" style="margin-top:12px">${msg}</p>`); el.removeAttribute('data-act'); }
  }
});
site.addEventListener('change', e => {
  const el = e.target;
  if (el.name === 'bz') { S.zone = el.value; render(true); }
  if (el.name === 'bf') { S.feats = el.checked ? [...S.feats, el.value] : S.feats.filter(f => f !== el.value); render(true); }
  if (el.id === 'b-sort') { S.sort = el.value; render(true); }
});
site.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  if (f.id === 'srch') { S.zone = $('#s-zone').value; S.guests = +$('#s-g').value; S.feats = []; go('elenco'); return; }
  const m = f.querySelector('.proto-msg'); if (m) { m.textContent = t('proto_form'); m.hidden = false; }
});

/* lightbox */
let lbList = [], lbI = 0;
const lb = $('#lb');
function showLb() { $('#lb-img').src = lbList[lbI]; $('#lb-cnt').textContent = `${esc(L(byId(S.slug).name))} · ${lbI + 1} / ${lbList.length}`; }
function openLb(i) { lbList = gal(byId(S.slug)); lbI = i; showLb(); lb.hidden = false; lb.querySelector('[data-lb="close"]').focus(); }
function closeLb() { lb.hidden = true; }
lb.addEventListener('click', e => {
  const b = e.target.closest('[data-lb]');
  if (!b) { if (e.target === lb || e.target.classList.contains('lb-stage')) closeLb(); return; }
  if (b.dataset.lb === 'close') closeLb();
  if (b.dataset.lb === 'prev') { lbI = (lbI - 1 + lbList.length) % lbList.length; showLb(); }
  if (b.dataset.lb === 'next') { lbI = (lbI + 1) % lbList.length; showLb(); }
});
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowRight') { lbI = (lbI + 1) % lbList.length; showLb(); }
  if (e.key === 'ArrowLeft') { lbI = (lbI - 1 + lbList.length) % lbList.length; showLb(); }
});

parseHash();
render();
