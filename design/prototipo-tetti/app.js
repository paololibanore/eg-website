/* ===== EasyGuest · prototipo direzione Tetti =====
   Contenuti da ../prototipo-layout/src/data.js (APTS, ZONES, FEATS, WHY, OWNER, REVIEWS, T).
   Pagine: #home, #case, #casa-<id>, #proprietari. Lingua IT/EN. */

const IMG = '../prototipo-layout/img/';
const DIRS = { tetti: '../prototipo-tetti/', salotto: '../prototipo-salotto/', salotto2: '../prototipo-salotto-2/' };
const CURRENT = 'tetti';
const PHONE = '+39 348 262 9088', MAIL = 'cristina@easyguest.it';

/* Testi di data.js adattati per questo prototipo, senza il check-in a qualunque ora.
   data.js resta invariato perché lo usa anche il prototipo Portici/Cortile. */
const STEPS = OWNER.steps.map((s, i) => i === 3 ? { ...s, d: {
  it: 'Selezione degli ospiti, accoglienza, pulizie e piccola manutenzione.',
  en: 'Guest screening, welcome, cleaning and minor maintenance.' } } : s);
const GUEST_SERVICES = {
  it: OWNER.guestServices.it.filter(s => !/qualunque orario/.test(s)),
  en: OWNER.guestServices.en.filter(s => !/at any time/.test(s)),
};
const S = { lang: 'it', page: 'home', id: null, menu: false, hero: 'home' };
try { const l = localStorage.getItem('eg-proto-lang'); if (l === 'it' || l === 'en') S.lang = l; } catch (e) {}

const $ = (s, r = document) => r.querySelector(s);
const L = o => (o && typeof o === 'object' && 'it' in o) ? o[S.lang] : o;
const tx = (it, en) => S.lang === 'it' ? it : en;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const byId = id => APTS.find(a => a.id === id);
const num = a => APTS.indexOf(a) + 1;
const cover = a => `${IMG}c-${a.id}.jpg`;
const gal = a => Array.from({ length: a.imgs }, (_, i) => `${IMG}g-${a.id}-${String(i).padStart(2, '0')}.jpg`);
const pl = (n, one, many) => `${n} ${n === 1 ? L(T[one]) : L(T[many])}`;

/* posizioni indicative, ricavate dagli indirizzi */
const POS = {
  'the-heritage': [45.0693, 7.6862], 'maison-chic': [45.0640, 7.6740], 'loft-augusta': [45.0715, 7.6880],
  'obelisque-1850': [45.0742, 7.6800], 'cozy-flat-gioberti': [45.0624, 7.6712], 'bright-loft': [45.0662, 7.6812],
  'terrazza-sui-tetti': [45.0682, 7.6928], 'charmant-maison': [45.0731, 7.6815], 'casa-pietro-micca': [45.0702, 7.6815],
  'casetta-in-centro': [45.0661, 7.6760], 'mole-33': [45.0702, 7.6948], 'rifugio-di-charme': [45.0766, 7.6792],
  'torino-bohemienne': [45.0700, 7.6992], 'loft-33': [45.0708, 7.6956], 'casa-quadrilatero': [45.0766, 7.6768],
  'my-home-turin': [45.0660, 7.6900], 'mansarda-porta-nuova': [45.0656, 7.6768],
};

const IC = {
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 4.6a3 3 0 0 1 0 6"/><path d="M18 14.6c2 .6 3.2 2.4 3.2 5"/>',
  bed: '<path d="M3 18V6"/><path d="M3 13h18v5"/><path d="M21 13v-1.5A3.5 3.5 0 0 0 17.5 8H11v5"/><circle cx="7" cy="10.5" r="1.7"/>',
  bath: '<path d="M4 12h16v2.5A4.5 4.5 0 0 1 15.5 19h-7A4.5 4.5 0 0 1 4 14.5z"/><path d="M6.5 12V6.2a2.2 2.2 0 0 1 4-1.2"/><path d="M7 19l-1 2M17 19l1 2"/>',
  area: '<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 9h5V4M20 15h-5v5"/>',
  lift: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 9.5l3-3 3 3M9 14.5l3 3 3-3"/>',
  car: '<path d="M4 16v-3.5L6.2 7h11.6L20 12.5V16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="M4 12.5h16"/><path d="M6 17v2M18 17v2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  snow: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/>',
  desk: '<path d="M3 10h18M5 10v10M19 10v10M14 10v5h5"/><path d="M8 10V5h8v5"/>',
  dish: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8h16"/><circle cx="12" cy="14.5" r="3.5"/>',
  wash: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13" r="4.5"/><path d="M7 6h2"/>',
  wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r=".9"/>',
  tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',
  pan: '<path d="M3 11h13v2.5A5.5 5.5 0 0 1 10.5 19h-2A5.5 5.5 0 0 1 3 13.5z"/><path d="M16 12h5M7.5 4v4M11.5 4v4"/>',
  view: '<path d="M12 2.5l-1.6 7h3.2z"/><path d="M9 9.5h6v10.5H9z"/><path d="M4 20h16"/>',
  leaf: '<path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14z"/><path d="M5 19l8-8"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16.5 6.5l3 3"/>',
  home: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>',
  pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  photos: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>',
};
const ic = (n, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ''}</svg>`;

/* ===== mappa illustrata del centro ===== */
const BOX = { n: 45.0800, s: 45.0590, w: 7.6680, e: 7.7060 };
const MW = 800, MH = Math.round(MW * ((BOX.n - BOX.s) * 111) / ((BOX.e - BOX.w) * 78.7));
const P = (lat, lng) => [(lng - BOX.w) / (BOX.e - BOX.w) * MW, (BOX.n - lat) / (BOX.n - BOX.s) * MH];
let MAPBASE = null;
function mapBase() {
  if (MAPBASE) return MAPBASE;
  const line = (pts, cls, w) => `<path class="${cls}" stroke-width="${w}" d="M${pts.map(p => P(...p).map(v => v.toFixed(1)).join(' ')).join(' L')}"/>`;
  let blocks = '';
  const ang = -0.06, riverX = P(45.07, 7.7025)[0] - 30;
  for (let i = -6; i < 14; i++) for (let j = -6; j < 12; j++) {
    const x = i * 58, y = j * 52, rx = x * Math.cos(ang) - y * Math.sin(ang) + 20, ry = x * Math.sin(ang) + y * Math.cos(ang) + 10;
    if (rx < -80 || rx > riverX || ry < -80 || ry > MH + 40) continue;
    blocks += `<rect class="blk" x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="46" height="40" rx="2" transform="rotate(${(ang * 57.3).toFixed(2)} ${rx.toFixed(1)} ${ry.toFixed(1)})"/>`;
  }
  const [gx, gy] = P(45.0748, 7.6880);
  const lm = (lat, lng, t, dx = 0, dy = 0) => { const [x, y] = P(lat, lng); return `<text class="lm" x="${x + dx}" y="${y + dy}">${t}</text>`; };
  MAPBASE = `<rect width="${MW}" height="${MH}" fill="var(--map-bg)"/>${blocks}
    <ellipse class="park" cx="${gx}" cy="${gy}" rx="70" ry="34"/>
    <path class="park" d="M${P(45.0605, 7.6905).join(' ')} L${P(45.0598, 7.6975).join(' ')} L${P(45.0588, 7.6960).join(' ')} L${P(45.0588, 7.6890).join(' ')} Z"/>
    ${line([[45.0820, 7.7060], [45.0760, 7.7048], [45.0700, 7.7036], [45.0650, 7.7032], [45.0610, 7.6990], [45.0575, 7.6930]], 'river', 26)}
    ${line([[45.0628, 7.6690], [45.0622, 7.6785], [45.0612, 7.6900], [45.0605, 7.6990]], 'st-main', 9)}
    ${line([[45.0790, 7.6690], [45.0785, 7.6850], [45.0780, 7.6990], [45.0770, 7.7045]], 'st-main', 9)}
    ${line([[45.0712, 7.6852], [45.0680, 7.6830], [45.0640, 7.6800], [45.0622, 7.6785]], 'st-main', 7)}
    ${line([[45.0712, 7.6862], [45.0690, 7.6920], [45.0665, 7.6985], [45.0652, 7.7012]], 'st-main', 7)}
    ${line([[45.0735, 7.6700], [45.0722, 7.6780], [45.0712, 7.6852]], 'st', 5)}
    ${line([[45.0712, 7.6852], [45.0697, 7.6800], [45.0685, 7.6745]], 'st', 5)}
    ${lm(45.0712, 7.6852, 'Piazza Castello', 14, -14)}${lm(45.0690, 7.6932, 'Mole', 14, 24)}${lm(45.0618, 7.6770, 'Porta Nuova', -40, 28)}
    ${lm(45.0757, 7.6800, 'Quadrilatero', -96, -8)}${lm(45.0650, 7.6995, 'Piazza Vittorio', -44, 28)}${lm(45.0720, 7.7038, 'Po', 18, 0)}${lm(45.0592, 7.6930, 'Valentino', -24, -12)}`;
  return MAPBASE;
}
function mapHTML(cur) {
  const pins = APTS.map(a => {
    const [x, y] = P(...POS[a.id]);
    const cls = a.id === cur ? 'pin cur' : (cur ? 'pin dim' : 'pin');
    return `<g class="${cls}" data-id="${a.id}" tabindex="0" role="link" aria-label="${esc(L(a.name))}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15"/><text x="${x.toFixed(1)}" y="${y.toFixed(1)}">${num(a)}</text></g>`;
  }).join('');
  return `<div class="map"><svg viewBox="0 0 ${MW} ${MH}" role="img" aria-label="${tx('Mappa del centro di Torino con gli appartamenti', 'Map of central Turin with the apartments')}">${mapBase()}${pins}</svg><div class="map-tip" hidden></div></div>
    <p class="map-note">${tx('Prototipo: posizioni indicative. Nel sito sarà una mappa interattiva con le posizioni esatte.', 'Prototype: approximate positions. The live site will use an interactive map with exact locations.')}</p>`;
}

/* ===== componenti ===== */
function card(a) {
  return `<a class="card" href="#casa-${a.id}" data-id="${a.id}">
    <div class="ph"><img src="${cover(a)}" alt="" loading="lazy"></div>
    <div class="t"><span class="n">${num(a)}</span><h3>${esc(L(a.name))}</h3></div>
    <p class="tag">${esc(L(a.tag))}</p>
    <p class="meta"><span>${ic('pin')}${esc(a.addr || L(ZONES[a.zone]))}</span><span>${ic('users')}${pl(a.guests, 'guest1', 'guests')}</span></p>
  </a>`;
}

function header() {
  const cur = p => S.page === p ? ' aria-current="page"' : '';
  return `<div class="proto"><div class="wrap">
      <b>${tx('Prototipo', 'Prototype')}</b><span class="hint">${tx('Contenuti reali, link di prenotazione finti', 'Real content, booking links are placeholders')}</span>
      <span class="dir" role="group" aria-label="${tx('Direzione', 'Direction')}"><a href="${DIRS.salotto + location.hash}" aria-current="${CURRENT === 'salotto'}">Salotto</a><a href="${DIRS.tetti + location.hash}" aria-current="${CURRENT === 'tetti'}">Tetti</a><a href="${DIRS.salotto2 + location.hash}" aria-current="${CURRENT === 'salotto2'}">Salotto 2</a></span>
      ${S.page === 'home' ? `<span class="dir" role="group" aria-label="${tx('Apertura della home', 'Home opening')}"><a href="#home" aria-current="${S.hero === 'home'}">${tx('Foto a lato', 'Side photo')}</a><a href="#home-foto" aria-current="${S.hero === 'home-foto'}">${tx('Foto intera', 'Full photo')}</a></span>` : ''}
      <span class="sp"></span>
      <nav aria-label="${tx('Pagine del prototipo', 'Prototype pages')}">
        <a href="#${S.hero}"${cur('home')}>Home</a><a href="#case"${cur('case')}>${tx('Elenco', 'List')}</a>
        <a href="#casa-terrazza-sui-tetti"${cur('casa')}>${tx('Scheda', 'Listing')}</a><a href="#proprietari"${cur('proprietari')}>${tx('Proprietari', 'Owners')}</a>
      </nav></div></div>
    <header class="top${S.menu ? ' open' : ''}"><div class="wrap">
      <a class="logo" href="#${S.hero}"><img src="${IMG}logo-wordmark.svg" alt="EasyGuest"></a>
      <span class="sp"></span>
      <nav aria-label="${tx('Navigazione principale', 'Main navigation')}">
        <a href="#case"${cur('case')}>${L(T.nav_apts)}</a>
        <a href="#proprietari"${cur('proprietari')}>${L(T.nav_owners)}</a>
        <a href="#home-chi">${L(T.nav_about)}</a>
        <a href="#contatti">${L(T.nav_contact)}</a>
      </nav>
      <div class="lang" role="group" aria-label="${tx('Lingua', 'Language')}"><button type="button" data-lang="it" aria-pressed="${S.lang === 'it'}">IT</button><button type="button" data-lang="en" aria-pressed="${S.lang === 'en'}">EN</button></div>
      <a class="btn small cta" href="#contatti">${tx('Contattaci', 'Contact us')}</a>
      <button class="burger" type="button" aria-expanded="${S.menu}" aria-label="Menu">${ic('menu')}</button>
    </div></header>`;
}

function footer() {
  return `<footer id="contatti"><div class="wrap">
    <div><img src="${IMG}logo-wordmark-white.svg" alt="EasyGuest">
      <p>${tx('Property manager boutique a Torino, dal 2015. Case scelte nel centro, seguite di persona.', 'Boutique property manager in Turin since 2015. Selected homes in the centre, looked after in person.')}</p>
      <p>${L(T.piemonte)}</p></div>
    <div><h4>${L(T.nav_contact)}</h4>
      <p>${L(T.phone_label)}: <span class="sel">${PHONE}</span></p>
      <p>Email: <span class="sel">${MAIL}</span></p></div>
    <div><h4>${tx('Il sito', 'Site')}</h4>
      <p><a href="#case">${L(T.nav_apts)}</a></p><p><a href="#proprietari">${L(T.nav_owners)}</a></p><p><a href="#home-chi">${L(T.nav_about)}</a></p></div>
    <div class="copy">© ${new Date().getFullYear()} EasyGuest · ${L(T.rights)}</div>
  </div></footer>`;
}

/* ===== pagine ===== */
function pageHome() {
  const pick = ['terrazza-sui-tetti', 'the-heritage', 'obelisque-1850', 'maison-chic', 'casa-quadrilatero', 'torino-bohemienne'].map(byId);
  const rev = REVIEWS[0];
  const full = S.hero === 'home-foto';
  const intro = `
      <div class="kicker">${tx('Property manager boutique a Torino, dal 2015', 'Boutique property manager in Turin, since 2015')}</div>
      <h1 class="h-xl">${tx('Torino,<br>vista <em>da casa</em>', 'Turin,<br>seen <em>from home</em>')}</h1>
      <p class="lead">${tx('Diciassette appartamenti in centro, scelti e seguiti di persona. Restiamo a disposizione per tutto il soggiorno.', 'Seventeen apartments in the centre, chosen and looked after in person. We stay on hand throughout your stay.')}</p>`;
  return (full ? `
  <div class="hero-full">
    <img src="${IMG}h-the-heritage.jpg" alt="${tx('Il salone con il soffitto affrescato di The Heritage', 'The frescoed living room of The Heritage')}">
    <div class="wrap">
      <div class="txt">${intro}
        <div class="btns"><a class="btn sun" href="#case">${tx('Scopri le case', 'See the homes')}</a><a class="btn on-deep" href="#proprietari">${L(T.cta_owner)}</a></div>
      </div>
      <a class="cap" href="#casa-the-heritage">The Heritage ${ic('arrow')}</a>
    </div>
  </div>` : `
  <div class="hero"><div class="wrap">
    <div>${intro}
      <div class="btns"><a class="btn sun" href="#case">${tx('Scopri le case', 'See the homes')}</a><a class="btn ghost" href="#proprietari">${L(T.cta_owner)}</a></div>
    </div>
    <figure>
      <img src="${IMG}g-terrazza-sui-tetti-08.jpg" alt="${tx('La terrazza di Via Po con vista sulla Mole', 'The Via Po terrace with a view of the Mole')}">
      <figcaption>La Terrazza sui Tetti, Via Po</figcaption>
    </figure>
  </div></div>`) + `

  <div class="band"><div class="wrap">
    <div><h3>${tx('Case scelte', 'Selected homes')}</h3><p>${tx('Un numero limitato di appartamenti, ognuno visitato e preparato da noi.', 'A limited number of apartments, each one visited and prepared by us.')}</p></div>
    <div><h3>${tx('Una persona, non un call center', 'A person, not a call centre')}</h3><p>${tx('Risponde chi conosce la casa, in italiano e in inglese.', 'You talk to someone who knows the place, in Italian or English.')}</p></div>
    <div><h3>${tx('Nel centro', 'In the centre')}</h3><p>${tx('Dal Quadrilatero alla Mole, tutto si raggiunge a piedi.', 'From the Quadrilatero to the Mole, everything is within walking distance.')}</p></div>
  </div></div>

  <section><div class="wrap">
    <div class="sec-head">
      <div><div class="kicker">${L(T.nav_apts)}</div><h2 class="h-l">${tx('Dove <em>dormire</em> a Torino', 'Where to <em>stay</em> in Turin')}</h2></div>
      <a class="link" href="#case">${tx('Tutte le 17 case e la mappa', 'All 17 homes and the map')} ${ic('arrow')}</a>
    </div>
    <div class="cards">${pick.map(card).join('')}</div>
  </div></section>

  <section class="about" id="home-chi" style="background:var(--paper)"><div class="wrap">
    <figure><img src="${IMG}${full ? 'g-terrazza-sui-tetti-08.jpg' : 'g-the-heritage-03.jpg'}" alt="" loading="lazy"></figure>
    <div>
      <div class="kicker">${L(T.nav_about)}</div>
      <h2 class="h-l">${tx('Ogni casa ha <em>qualcuno</em> che la conosce', 'Every home has <em>someone</em> who knows it')}</h2>
      <p class="lead">${tx('Cristina Rondolino ha fondato EasyGuest nel 2015, tra i primi a Torino a occuparsi di affitti brevi. Oggi segue con il suo gruppo un numero limitato di case nel centro.', 'Cristina Rondolino founded EasyGuest in 2015, among the first in Turin to work in short stays. Today she and her team look after a limited number of homes in the centre.')}</p>
      <div class="why">${WHY.map(w => `<div>${ic(w.icon)}<h3>${L(w.t)}</h3><p>${L(w.d)}</p></div>`).join('')}</div>
    </div>
  </div></section>

  <section class="quote"><div class="wrap">
    <blockquote>«${esc(rev.q)}»</blockquote>
    <cite>${esc(rev.who)} · ${L(rev.from)} · ${L(T.original)} (${rev.lang})</cite>
    <span class="note">${L(T.rev_note)}</span>
  </div></section>

  <section class="deep"><div class="wrap">
    <div>
      <div class="kicker" style="color:var(--sun)">${L(T.nav_owners)}</div>
      <h2 class="h-l">${tx('Hai una casa a Torino? <em>Ce ne occupiamo noi</em>', 'Own a home in Turin? <em>We take care of it</em>')}</h2>
      <p>${tx('Gestione, promozione, accoglienza e pulizie. Tu decidi quando usare la casa, noi pensiamo al resto.', 'Management, promotion, check-in and cleaning. You decide when to use your home, we handle the rest.')}</p>
      <a class="btn sun" href="#proprietari">${L(T.cta_owner)}</a>
    </div>
    <ul>${OWNER.benefits.map(b => `<li><b>${L(b.t)}</b><span>${L(b.d)}</span></li>`).join('')}</ul>
  </div></section>`;
}

function pageList() {
  return `<div class="listpage"><div class="wrap">
    <section style="padding-top:24px">
      <div class="kicker">${L(T.nav_apts)}</div>
      <h1 class="h-l">${tx('Dove <em>dormire</em> a Torino', 'Where to <em>stay</em> in Turin')}</h1>
      <p class="lead">${tx('17 case nel centro, dal Quadrilatero a Vanchiglia. Passa sopra un appartamento per vederlo sulla mappa.', '17 homes in the centre, from the Quadrilatero to Vanchiglia. Hover over an apartment to see it on the map.')}</p>
      <div class="listmap" data-sync>
        <div class="cards">${APTS.map(card).join('')}</div>
        <div class="mapbox">${mapHTML(null)}</div>
      </div>
    </section>
  </div></div>`;
}

function pageApt(a) {
  const g = gal(a);
  const facts = [['users', pl(a.guests, 'guest1', 'guests')], ['bed', pl(a.beds, 'bedroom1', 'bedrooms')], ['bath', pl(a.baths, 'bath1', 'baths')]];
  if (a.sqm) facts.push(['area', `${a.sqm} m²`]);
  const others = APTS.filter(o => o.zone === a.zone && o.id !== a.id).concat(APTS.filter(o => o.zone !== a.zone)).slice(0, 3);
  const feats = [...a.feats].sort((x, y) => (HIGHLIGHT_ORDER.indexOf(x) + 1 || 99) - (HIGHLIGHT_ORDER.indexOf(y) + 1 || 99));
  return `<div class="wrap">
    <div class="apt-head">
      <a class="back" href="#case">${ic('arrow')}${tx('Tutte le case', 'All homes')}</a>
      <h1 class="h-l">${esc(L(a.name))}</h1>
      <div class="where">${ic('pin')}${esc(a.addr ? a.addr + ' · ' : '')}${esc(L(ZONES[a.zone]))}</div>
    </div>
    <div class="gallery">
      ${g.slice(0, 5).map((src, i) => `<button type="button" data-photo="${i}" aria-label="${tx('Apri foto', 'Open photo')} ${i + 1}"><img src="${src}" alt="" ${i ? 'loading="lazy"' : ''}></button>`).join('')}
      <button type="button" class="btn sun small all" data-photo="0">${ic('photos')}${L(T.all_photos)} (${g.length})</button>
    </div>
    <div class="apt-body">
      <div>
        <div class="facts">${facts.map(([i, t]) => `<div>${ic(i)}${t}</div>`).join('')}</div>
        <p class="tagline">${esc(L(a.tag))}</p>
        <p class="desc">${esc(L(a.desc))}</p>
        <h2>${L(T.services)}</h2>
        <ul class="feats">${feats.map(f => `<li>${ic(FEATS[f].icon)}${L(FEATS[f])}</li>`).join('')}</ul>
        <h2>${L(T.the_zone)} · ${L(ZONES[a.zone])}</h2>
        <p class="desc" style="margin-bottom:22px">${L(ZONES[a.zone].d)}</p>
        ${mapHTML(a.id)}
        <div class="codes"><b>CIN</b><code>${a.cin}</code><b>CIR</b><code>${a.cir}</code><p>${L(T.codes_note)}</p></div>
      </div>
      <aside class="book">
        <h3>${tx('Prenota direttamente', 'Book direct')}</h3>
        <p>${tx(`Fino a ${a.guests} ospiti. Scrivici per date, arrivo e richieste particolari.`, `Up to ${a.guests} guests. Write to us about dates, arrival and any special requests.`)}</p>
        <button class="btn sun" type="button" data-proto>${L(T.check)}</button>
        <button class="btn ghost" type="button" data-proto>${L(T.write)}</button>
        <div class="feedback" hidden></div>
        <div class="who"><i>C</i><span>${tx('Risponde Cristina o una persona del suo gruppo, che conosce la casa.', 'Cristina or someone from her team will reply, someone who knows the place.')}</span></div>
        <p class="proto-note">${L(T.proto_form)}</p>
      </aside>
    </div>
  </div>
  <section style="background:var(--paper)"><div class="wrap">
    <div class="sec-head"><h2 class="h-l">${L(T.more_apts)}</h2><a class="link" href="#case">${tx('Tutte le case', 'All homes')} ${ic('arrow')}</a></div>
    <div class="cards">${others.map(card).join('')}</div>
  </div></section>`;
}

function pageOwners() {
  return `<div class="owners-hero"><div class="wrap">
    <div>
      <div class="kicker">${L(T.nav_owners)}</div>
      <h1 class="h-xl" style="font-size:clamp(46px,6vw,78px)">${tx('La tua casa, <em>seguita come la nostra</em>', 'Your home, <em>looked after like ours</em>')}</h1>
      <p class="lead">${tx('Dal 2015 gestiamo appartamenti nel centro di Torino per conto dei proprietari. Ne seguiamo un numero limitato, per conoscerli tutti di persona.', 'Since 2015 we have managed apartments in central Turin on behalf of their owners. We look after a limited number so that we know each one in person.')}</p>
      <div class="btns"><a class="btn sun" href="#proprietari-contatto">${tx('Parliamone', 'Let’s talk')}</a></div>
    </div>
    <img src="${IMG}g-maison-chic-00.jpg" alt="">
  </div></div>

  <section style="background:var(--paper)"><div class="wrap">
    <h2 class="h-l" style="margin-bottom:36px">${tx('Perché affidarla a <em>EasyGuest</em>', 'Why choose <em>EasyGuest</em>')}</h2>
    <div class="benefits">${OWNER.benefits.map(b => `<div><h3>${L(b.t)}</h3><p>${L(b.d)}</p></div>`).join('')}</div>
  </div></section>

  <section><div class="wrap">
    <h2 class="h-l" style="margin-bottom:36px">${tx('Come <em>funziona</em>', 'How it <em>works</em>')}</h2>
    <ol class="steps">${STEPS.map(s => `<li><h3>${L(s.t)}</h3><p>${L(s.d)}</p></li>`).join('')}</ol>
  </div></section>

  <section class="deep"><div class="wrap">
    <div><div class="kicker" style="color:var(--sun)">${tx('Per i tuoi ospiti', 'For your guests')}</div>
      <h2 class="h-l">${tx('Cosa trovano <em>quando arrivano</em>', 'What they find <em>when they arrive</em>')}</h2></div>
    <ul>${L(GUEST_SERVICES).map(s => `<li><span style="color:var(--on-deep);font-size:16px">${esc(s)}</span></li>`).join('')}</ul>
  </div></section>

  <section id="proprietari-contatto"><div class="wrap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:40px;align-items:center">
    <div><h2 class="h-l">${tx('Raccontaci <em>la tua casa</em>', 'Tell us about <em>your home</em>')}</h2>
      <p class="lead">${tx('Scrivici o chiamaci per una prima valutazione della casa.', 'Write or call us for a first assessment of your home.')}</p></div>
    <div class="contact-card">
      <div class="row">${ic('phone')}<span class="sel" style="color:var(--ink)">${PHONE}</span> <button class="copybtn" type="button" data-copy="${PHONE}">${tx('Copia', 'Copy')}</button></div>
      <div class="row">${ic('mail')}<span class="sel" style="color:var(--ink)">${MAIL}</span> <button class="copybtn" type="button" data-copy="${MAIL}">${tx('Copia', 'Copy')}</button></div>
      <small>${tx('Prototipo: nel sito qui ci sarà anche un modulo di contatto.', 'Prototype: the live site will also have a contact form here.')}</small>
    </div>
  </div></section>`;
}

/* ===== interazioni ===== */
function wireMap(root) {
  const map = $('.map', root); if (!map) return;
  const tip = $('.map-tip', map);
  const hot = (id, on) => root.querySelectorAll(`[data-id="${id}"]`).forEach(el => el.classList.toggle('hot', on));
  const show = (g, on) => {
    const a = byId(g.dataset.id);
    if (on) {
      const c = g.querySelector('circle'), r = map.getBoundingClientRect(), b = c.getBoundingClientRect();
      tip.innerHTML = `<b>${esc(L(a.name))}</b>${esc(a.addr || L(ZONES[a.zone]))} · ${pl(a.guests, 'guest1', 'guests')}`;
      tip.style.left = (b.left + b.width / 2 - r.left) + 'px'; tip.style.top = (b.top - r.top) + 'px'; tip.hidden = false;
    } else tip.hidden = true;
  };
  map.querySelectorAll('.pin').forEach(g => {
    g.addEventListener('mouseenter', () => { hot(g.dataset.id, true); show(g, true); });
    g.addEventListener('mouseleave', () => { hot(g.dataset.id, false); show(g, false); });
    g.addEventListener('focus', () => show(g, true));
    g.addEventListener('blur', () => show(g, false));
    g.addEventListener('click', () => { location.hash = 'casa-' + g.dataset.id; });
    g.addEventListener('keydown', e => { if (e.key === 'Enter') location.hash = 'casa-' + g.dataset.id; });
  });
  if (root.hasAttribute('data-sync')) root.querySelectorAll('.card').forEach(c => {
    c.addEventListener('mouseenter', () => hot(c.dataset.id, true));
    c.addEventListener('mouseleave', () => hot(c.dataset.id, false));
  });
}

function openLightbox(a, start) {
  const lb = $('#lightbox'), grid = $('#lbgrid');
  grid.innerHTML = gal(a).map((src, i) => `<img src="${src}" alt="${esc(L(a.name))}, ${tx('foto', 'photo')} ${i + 1}" id="lb-${i}">`).join('');
  $('#lbclose').textContent = tx('Chiudi', 'Close');
  lb.hidden = false; document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => { const el = $('#lb-' + start); if (el && start) el.scrollIntoView(); $('#lbclose').focus(); });
}
function closeLightbox() { $('#lightbox').hidden = true; document.body.style.overflow = ''; }
$('#lbclose').addEventListener('click', closeLightbox);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#lightbox').hidden) closeLightbox(); });

/* ===== rendering e percorsi ===== */
function parse() {
  const h = location.hash.slice(1);
  if (h.startsWith('casa-') && byId(h.slice(5))) return { page: 'casa', id: h.slice(5) };
  if (h === 'case' || h === 'proprietari') return { page: h };
  if (h === 'proprietari-contatto') return { page: 'proprietari', anchor: h };
  if (h === 'home' || h === 'home-foto') S.hero = h;
  return { page: 'home', anchor: h === 'home-chi' ? h : null };
}
function render(keepScroll) {
  const r = parse(); S.page = r.page; S.id = r.id || null;
  document.documentElement.lang = S.lang;
  const a = r.id ? byId(r.id) : null;
  const body = r.page === 'case' ? pageList() : r.page === 'casa' ? pageApt(a) : r.page === 'proprietari' ? pageOwners() : pageHome();
  $('#app').innerHTML = header() + `<main>${body}</main>` + footer();
  document.title = (a ? L(a.name) + ' · ' : r.page === 'case' ? L(T.nav_apts) + ' · ' : r.page === 'proprietari' ? L(T.nav_owners) + ' · ' : '') + 'EasyGuest';
  $('#app').querySelectorAll('[data-sync], .apt-body').forEach(wireMap);
  $('#app').querySelectorAll('[data-photo]').forEach(b => b.addEventListener('click', () => openLightbox(a, +b.dataset.photo)));
  $('#app').querySelectorAll('[data-proto]').forEach(b => b.addEventListener('click', () => {
    const f = $('.book .feedback'); f.hidden = false; f.textContent = L(T.proto_form);
  }));
  $('#app').querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => {
    const done = () => { b.textContent = tx('Copiato', 'Copied'); };
    try { navigator.clipboard.writeText(b.dataset.copy).then(done, () => {}); } catch (e) {}
  }));
  $('#app').querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
    S.lang = b.dataset.lang; try { localStorage.setItem('eg-proto-lang', S.lang); } catch (e) {}
    render(true);
  }));
  const burger = $('.burger');
  if (burger) burger.addEventListener('click', () => { S.menu = !S.menu; $('.top').classList.toggle('open', S.menu); burger.setAttribute('aria-expanded', S.menu); });
  /* "Contatti" porta al piè di pagina della pagina corrente, senza cambiare pagina */
  $('#app').querySelectorAll('a[href="#contatti"]').forEach(l => l.addEventListener('click', e => {
    e.preventDefault(); S.menu = false; $('.top').classList.remove('open'); $('#contatti').scrollIntoView();
  }));
  if (r.anchor) { const el = document.getElementById(r.anchor); if (el) { el.scrollIntoView(); return; } }
  if (!keepScroll) window.scrollTo({ top: 0, behavior: 'instant' });
}
window.addEventListener('hashchange', () => { S.menu = false; render(); });
render();
