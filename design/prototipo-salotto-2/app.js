/* ===== EasyGuest · prototipo direzione Salotto 2 =====
   Contenuti da ../prototipo-layout/src/data.js (APTS, ZONES, FEATS, WHY, OWNER, REVIEWS, T).
   Pagine: #home, #case, #casa-<id>, #proprietari. Lingua IT/EN.
   Variante di Salotto: bianco panna, grigio #EAEAEA, teal per i dettagli; Prenota ora porta al modulo di richiesta. */

const IMG = '../prototipo-layout/img/';
const DIRS = { tetti: '../prototipo-tetti/', salotto: '../prototipo-salotto/', salotto2: '../prototipo-salotto-2/' };
const CURRENT = 'salotto2';
const PHONE = '+39 348 262 9088', MAIL = 'cristina@easyguest.it';

/* Testi di data.js adattati, senza il check-in a qualunque ora (data.js resta invariato). */
const STEPS = OWNER.steps.map((s, i) => i === 3 ? { ...s, d: {
  it: 'Selezione degli ospiti, accoglienza, pulizie e piccola manutenzione.',
  en: 'Guest screening, welcome, cleaning and minor maintenance.' } } : s);
const GUEST_SERVICES = {
  it: OWNER.guestServices.it.filter(s => !/qualunque orario/.test(s)),
  en: OWNER.guestServices.en.filter(s => !/at any time/.test(s)),
};

const S = { lang: 'it', page: 'home', id: null, menu: false };
try { const l = localStorage.getItem('eg-proto-lang'); if (l === 'it' || l === 'en') S.lang = l; } catch (e) {}

const $ = (s, r = document) => r.querySelector(s);
const L = o => (o && typeof o === 'object' && 'it' in o) ? o[S.lang] : o;
const tx = (it, en) => S.lang === 'it' ? it : en;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const byId = id => APTS.find(a => a.id === id);
const num = a => APTS.indexOf(a) + 1;
const nn = a => String(num(a)).padStart(2, '0');
const cover = a => `${IMG}c-${a.id}.jpg`;
const gal = a => Array.from({ length: a.imgs }, (_, i) => `${IMG}g-${a.id}-${String(i).padStart(2, '0')}.jpg`);
const pl = (n, one, many) => `${n} ${n === 1 ? L(T[one]) : L(T[many])}`;
const where = a => a.addr || L(ZONES[a.zone]);

const POS = {
  'the-heritage': [45.0693, 7.6862], 'maison-chic': [45.0640, 7.6740], 'loft-augusta': [45.0715, 7.6880],
  'obelisque-1850': [45.0742, 7.6800], 'cozy-flat-gioberti': [45.0624, 7.6712], 'bright-loft': [45.0662, 7.6812],
  'terrazza-sui-tetti': [45.0682, 7.6928], 'charmant-maison': [45.0731, 7.6815], 'casa-pietro-micca': [45.0702, 7.6815],
  'casetta-in-centro': [45.0661, 7.6760], 'mole-33': [45.0702, 7.6948], 'rifugio-di-charme': [45.0766, 7.6792],
  'torino-bohemienne': [45.0700, 7.6992], 'loft-33': [45.0708, 7.6956], 'casa-quadrilatero': [45.0766, 7.6768],
  'my-home-turin': [45.0660, 7.6900], 'mansarda-porta-nuova': [45.0656, 7.6768],
};

const IC = {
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
  pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2a6.5 6.5 0 0 1 3.5 5.8"/>',
  bed: '<path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11" r="2"/>',
  bath: '<path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/><path d="M6 12V5.5A2.5 2.5 0 0 1 10.5 4M7 19l-1 2M17 19l1 2"/>',
  area: '<rect x="4" y="4" width="16" height="16"/><path d="M4 9h3M4 14h3M9 4v3M14 4v3"/>',
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ''}</svg>`;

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
    blocks += `<rect class="blk" x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="46" height="40" transform="rotate(${(ang * 57.3).toFixed(2)} ${rx.toFixed(1)} ${ry.toFixed(1)})"/>`;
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
const card = a => `<a class="card" href="#casa-${a.id}" data-id="${a.id}">
    <div class="ph"><img src="${cover(a)}" alt="" loading="lazy"></div>
    <div class="eyebrow">N. ${nn(a)} · ${esc(where(a))}</div>
    <h3>${esc(L(a.name))}</h3>
    <p>${pl(a.guests, 'guest1', 'guests')} · ${pl(a.beds, 'bedroom1', 'bedrooms')}</p>
  </a>`;
/* Scheda grande per l'elenco, come in Tetti: foto 4:3, nome, una riga e i dati principali. */
const lcard = a => `<a class="card" href="#casa-${a.id}" data-id="${a.id}">
    <div class="ph"><img src="${cover(a)}" alt="" loading="lazy"></div>
    <div class="eyebrow">N. ${nn(a)} · ${esc(where(a))}</div>
    <h3>${esc(L(a.name))}</h3>
    <p class="tag">${esc(L(a.tag))}</p>
    <p>${pl(a.guests, 'guest1', 'guests')} · ${pl(a.beds, 'bedroom1', 'bedrooms')} · ${pl(a.baths, 'bath1', 'baths')}</p>
  </a>`;
const row = a => `<a class="row" href="#casa-${a.id}" data-id="${a.id}">
    <img src="${cover(a)}" alt="" loading="lazy">
    <div><div class="eyebrow">N. ${nn(a)} · ${esc(where(a))}</div>
      <h3>${esc(L(a.name))}</h3>
      <p class="tag">${esc(L(a.tag))}</p>
      <p class="meta">${pl(a.guests, 'guest1', 'guests')} · ${pl(a.beds, 'bedroom1', 'bedrooms')} · ${pl(a.baths, 'bath1', 'baths')}</p></div>
  </a>`;

function header() {
  const cur = p => S.page === p ? ' aria-current="page"' : '';
  const other = d => DIRS[d] + location.hash;
  const book = S.page === 'casa' ? `#prenota-${S.id}` : '#prenota';
  return `<div class="proto"><div class="wrap">
      <b>${tx('Prototipo', 'Prototype')}</b><span class="hint">${tx('Contenuti reali, il modulo di richiesta non invia nulla', 'Real content, the request form sends nothing')}</span>
      <span class="dir" role="group" aria-label="${tx('Direzione', 'Direction')}"><a href="${other('salotto')}" aria-current="${CURRENT === 'salotto'}">Salotto</a><a href="${other('tetti')}" aria-current="${CURRENT === 'tetti'}">Tetti</a><a href="${other('salotto2')}" aria-current="${CURRENT === 'salotto2'}">Salotto 2</a></span>
      <span class="sp"></span>
      <nav aria-label="${tx('Pagine del prototipo', 'Prototype pages')}">
        <a href="#home"${cur('home')}>Home</a><a href="#case"${cur('case')}>${tx('Elenco', 'List')}</a>
        <a href="#casa-the-heritage"${cur('casa')}>${tx('Scheda', 'Listing')}</a><a href="#proprietari"${cur('proprietari')}>${tx('Proprietari', 'Owners')}</a><a href="#prenota-the-heritage"${cur('prenota')}>${tx('Richiesta', 'Request')}</a>
      </nav></div></div>
    <header class="top${S.menu ? ' open' : ''}"><div class="wrap">
      <nav class="l" aria-label="${tx('Navigazione principale', 'Main navigation')}">
        <a href="#case"${cur('case')}>${L(T.nav_apts)}</a><a href="#proprietari"${cur('proprietari')}>${tx('Proprietari', 'Owners')}</a>
      </nav>
      <a class="logo" href="#home"><img src="${IMG}logo-wordmark.svg" alt="EasyGuest"></a>
      <nav class="r">
        <a href="#home-chi">${L(T.nav_about)}</a><a href="#contatti">${L(T.nav_contact)}</a>
        <span class="lang" role="group" aria-label="${tx('Lingua', 'Language')}"><button type="button" data-lang="it" aria-pressed="${S.lang === 'it'}">IT</button><button type="button" data-lang="en" aria-pressed="${S.lang === 'en'}">EN</button></span>
        <a class="btn teal small cta" href="${book}">${tx('Prenota ora', 'Book now')}</a>
      </nav>
      <button class="burger" type="button" aria-expanded="${S.menu}" aria-label="Menu">${ic('menu')}</button>
    </div>
    <nav class="mobile-nav" aria-label="Menu">
      <a href="#case">${L(T.nav_apts)}</a><a href="#proprietari">${L(T.nav_owners)}</a><a href="#home-chi">${L(T.nav_about)}</a><a href="#contatti">${L(T.nav_contact)}</a>
    </nav></header>`;
}

function footer() {
  return `<footer id="contatti"><div class="wrap">
    <div class="brand"><img src="${IMG}logo-badge-white.svg" alt="EasyGuest">
      <p>${tx('Property manager boutique a Torino, dal 2015.', 'Boutique property manager in Turin, since 2015.')}</p></div>
    <div><h4>${L(T.nav_contact)}</h4>
      <p>${L(T.phone_label)}: <span class="sel">${PHONE}</span></p>
      <p>Email: <span class="sel">${MAIL}</span></p></div>
    <div><h4>${tx('Il sito', 'Site')}</h4>
      <p><a href="#case">${L(T.nav_apts)}</a></p><p><a href="#proprietari">${L(T.nav_owners)}</a></p><p><a href="#home-chi">${L(T.nav_about)}</a></p></div>
    <div><h4>${tx('Seguici', 'Follow us')}</h4>
      <p><a class="ig" href="https://www.instagram.com/easyguest_torino/" target="_blank" rel="noopener">${ic('instagram')}@easyguest_torino</a></p></div>
    <div class="copy">© ${new Date().getFullYear()} EasyGuest · ${L(T.rights)}</div>
  </div></footer>`;
}

/* ===== pagine ===== */
function pageHome() {
  const pick = ['the-heritage', 'obelisque-1850', 'terrazza-sui-tetti', 'maison-chic', 'charmant-maison', 'casa-quadrilatero'].map(byId);
  const rev = REVIEWS[0];
  return `
  <div class="hero">
    <img src="${IMG}h-the-heritage.jpg" alt="${tx('Il salotto affrescato di The Heritage', 'The frescoed living room at The Heritage')}">
    <div class="in">
      <div class="eyebrow">${tx('Torino · dal 2015', 'Turin · since 2015')}</div>
      <h1 class="h-xl">${tx('Case scelte nel cuore<br><em>di Torino</em>', 'Selected homes in the heart<br><em>of Turin</em>')}</h1>
      <hr class="rule">
      <p class="lead">${tx('Seguiamo di persona un numero limitato di appartamenti nel centro di Torino.', 'We personally look after a limited number of apartments in the centre of Turin.')}</p>
      <div class="btns"><a class="btn light" href="#case">${tx('Scopri le case', 'See the homes')}</a><a class="btn light-line" href="#proprietari">${L(T.cta_owner)}</a></div>
    </div>
    <span class="cap">The Heritage, ${tx('centro storico', 'historic centre')}</span>
  </div>

  <section><div class="wrap narrow">
    <div class="eyebrow">EasyGuest</div>
    <h2 class="h-l">${tx('Ogni casa ha qualcuno <em>che la conosce</em>', 'Every home has someone <em>who knows it</em>')}</h2>
    <p class="lead" style="margin-bottom:0">${tx('Scegliamo gli appartamenti uno per uno, li prepariamo prima di ogni arrivo e restiamo a disposizione degli ospiti per tutto il soggiorno.', 'We choose each apartment one by one, prepare it before every arrival and stay on hand for guests throughout their stay.')}</p>
  </div></section>

  <section style="padding-top:0"><div class="wrap">
    <div class="narrow" style="margin-bottom:48px"><div class="eyebrow">${L(T.nav_apts)}</div><h2 class="h-l">${tx('Dove soggiornare', 'Where to stay')}</h2></div>
    <div class="cards">${pick.map(card).join('')}</div>
    <div class="btns" style="margin-top:56px"><a class="btn line" href="#case">${tx('Tutte le 17 case e la mappa', 'All 17 homes and the map')}</a></div>
  </div></section>

  <section class="about" id="home-chi" style="background:var(--paper)"><div class="wrap">
    <figure><img src="${IMG}c-obelisque-1850.jpg" alt="" loading="lazy"></figure>
    <div>
      <div class="eyebrow">${L(T.nav_about)}</div>
      <h2 class="h-l">${tx('Dal 2015, <em>tra i primi a Torino</em>', 'Since 2015, <em>among the first in Turin</em>')}</h2>
      <p class="lead">${tx('Cristina Rondolino ha fondato EasyGuest nel 2015, quando gli affitti brevi in città erano agli inizi. Oggi segue con il suo gruppo un numero limitato di case nel centro.', 'Cristina Rondolino founded EasyGuest in 2015, when short stays in the city were just getting started. Today she and her team look after a limited number of homes in the centre.')}</p>
      <div class="why">${WHY.map(w => `<div><h3>${L(w.t)}</h3><p>${L(w.d)}</p></div>`).join('')}</div>
    </div>
  </div></section>

  <section class="quote"><div class="wrap narrow">
    <hr class="rule" style="color:var(--brass)">
    <blockquote>«${esc(rev.q)}»</blockquote>
    <cite>${esc(rev.who)} · ${L(rev.from)} · ${L(T.original)} (${rev.lang})</cite>
    <span class="note">${L(T.rev_note)}</span>
  </div></section>

  <section class="night"><div class="wrap narrow">
    <div class="eyebrow">${L(T.nav_owners)}</div>
    <h2 class="h-l">${tx('Hai una casa a Torino? <em>Ce ne occupiamo noi</em>', 'Own a home in Turin? <em>We take care of it</em>')}</h2>
    <p class="lead">${tx('Gestione, promozione, accoglienza e pulizie. Tu decidi quando usare la casa, noi pensiamo al resto.', 'Management, promotion, guest welcome and cleaning. You decide when to use your home, we handle the rest.')}</p>
    <div class="btns"><a class="btn light-line" href="#proprietari">${L(T.cta_owner)}</a></div>
  </div></section>`;
}

function pageList() {
  return `<section style="padding-block:72px 48px"><div class="wrap narrow">
      <div class="eyebrow">${L(T.nav_apts)}</div>
      <h1 class="h-l">${tx('Gli appartamenti', 'The apartments')}</h1>
      <p class="lead" style="margin-bottom:0">${tx('17 case nel centro di Torino, dal Quadrilatero a Vanchiglia. Passa sopra un appartamento per vederlo sulla mappa.', '17 homes in the centre of Turin, from the Quadrilatero to Vanchiglia. Hover over an apartment to see it on the map.')}</p>
    </div></section>
    <section style="padding-top:0"><div class="wrap">
      <div class="listmap" data-sync>
        <div class="cards">${APTS.map(lcard).join('')}</div>
        <div class="mapbox">${mapHTML(null)}</div>
      </div>
    </div></section>`;
}

function pageApt(a) {
  const g = gal(a);
  const facts = [['users', a.guests, a.guests === 1 ? L(T.guest1) : L(T.guests)], ['bed', a.beds, a.beds === 1 ? L(T.bedroom1) : L(T.bedrooms)], ['bath', a.baths, a.baths === 1 ? L(T.bath1) : L(T.baths)]];
  if (a.sqm) facts.push(['area', a.sqm, 'm²']);
  const others = APTS.filter(o => o.zone === a.zone && o.id !== a.id).concat(APTS.filter(o => o.zone !== a.zone)).slice(0, 3);
  const feats = [...a.feats].sort((x, y) => (HIGHLIGHT_ORDER.indexOf(x) + 1 || 99) - (HIGHLIGHT_ORDER.indexOf(y) + 1 || 99));
  return `<div class="wrap">
    <div class="apt-head">
      <a class="back" href="#case">${ic('arrow')}<span class="eyebrow" style="color:inherit">${tx('Tutte le case', 'All homes')}</span></a>
      <h1 class="h-l">${esc(L(a.name))}</h1>
      <div class="where">${ic('pin')}${esc(a.addr ? a.addr + ' · ' : '')}${esc(L(ZONES[a.zone]))}</div>
    </div>
    <div class="gallery">
      ${g.slice(0, 5).map((src, i) => `<button type="button" data-photo="${i}" aria-label="${tx('Apri foto', 'Open photo')} ${i + 1}"><img src="${src}" alt="" ${i ? 'loading="lazy"' : ''}></button>`).join('')}
      <button type="button" class="btn light all" data-photo="0">${L(T.all_photos)} (${g.length})</button>
    </div>
    <div class="apt-body">
      <div>
        <ul class="facts">${facts.map(([i, n, t]) => `<li>${ic(i)}<span><b>${n}</b> ${t}</span></li>`).join('')}</ul>
        <p class="tagline">${esc(L(a.tag))}</p>
        <p class="desc">${esc(L(a.desc))}</p>
        <h2>${L(T.services)}</h2>
        <ul class="feats">${feats.map(f => `<li>${ic(FEATS[f].icon)}${L(FEATS[f])}</li>`).join('')}</ul>
        <h2>${L(T.the_zone)}, <em>${L(ZONES[a.zone])}</em></h2>
        <p class="desc" style="margin-bottom:24px">${L(ZONES[a.zone].d)}</p>
        ${mapHTML(a.id)}
        <div class="codes"><b>CIN</b><code>${a.cin}</code><b>CIR</b><code>${a.cir}</code><p>${L(T.codes_note)}</p></div>
      </div>
      <aside class="book">
        <div class="eyebrow">${tx('Prenota direttamente', 'Book direct')}</div>
        <h3>${esc(L(a.name))}</h3>
        <p>${tx(`Fino a ${a.guests} ospiti. Indicaci le date e il numero di ospiti: controlliamo la disponibilità e ti rispondiamo con il prezzo del soggiorno.`, `Up to ${a.guests} guests. Tell us your dates and how many guests: we check availability and reply with the price of your stay.`)}</p>
        <a class="btn teal" href="#prenota-${a.id}">${tx('Prenota ora', 'Book now')}</a>
        <p class="who">${tx('Risponde Cristina o una persona del suo gruppo, che conosce la casa.', 'Cristina or someone from her team will reply, someone who knows the place.')}</p>
      </aside>
    </div>
  </div>
  <div class="bookbar"><span><b>${esc(L(a.name))}</b>${tx(`fino a ${a.guests} ospiti`, `up to ${a.guests} guests`)}</span><a class="btn teal small" href="#prenota-${a.id}">${tx('Prenota ora', 'Book now')}</a></div>
  <section style="background:var(--paper)"><div class="wrap">
    <div class="narrow" style="margin-bottom:48px"><div class="eyebrow">${L(T.nav_apts)}</div><h2 class="h-l">${L(T.more_apts)}</h2></div>
    <div class="cards">${others.map(card).join('')}</div>
    <div class="btns" style="margin-top:48px"><a class="btn line" href="#case">${tx('Tutte le case', 'All homes')}</a></div>
  </div></section>`;
}

function pageOwners() {
  const roman = ['I', 'II', 'III', 'IV'];
  return `<div class="hero" style="min-height:min(64vh,620px)">
    <img src="${IMG}g-charmant-maison-00.jpg" alt="">
    <div class="in">
      <div class="eyebrow">${L(T.nav_owners)}</div>
      <h1 class="h-xl">${tx('La tua casa,<br><em>seguita come la nostra</em>', 'Your home,<br><em>looked after like ours</em>')}</h1>
      <hr class="rule">
      <p class="lead">${tx('Dal 2015 gestiamo appartamenti nel centro di Torino per conto dei proprietari. Ne seguiamo un numero limitato, per conoscerli tutti di persona.', 'Since 2015 we have managed apartments in central Turin on behalf of their owners. We look after a limited number so that we know each one in person.')}</p>
      <div class="btns"><a class="btn light" href="#proprietari-contatto">${tx('Parliamone', 'Let’s talk')}</a></div>
    </div>
  </div>

  <section><div class="wrap">
    <div class="narrow" style="margin-bottom:56px"><div class="eyebrow">EasyGuest</div><h2 class="h-l">${tx('Perché affidarci <em>la tua casa</em>', 'Why entrust us <em>with your home</em>')}</h2></div>
    <div class="benefits">${OWNER.benefits.map(b => `<div><hr class="rule"><h3>${L(b.t)}</h3><p>${L(b.d)}</p></div>`).join('')}</div>
  </div></section>

  <section style="background:var(--paper)"><div class="wrap">
    <div class="narrow" style="margin-bottom:48px"><div class="eyebrow">${tx('Il percorso', 'The process')}</div><h2 class="h-l">${tx('Come <em>funziona</em>', 'How it <em>works</em>')}</h2></div>
    <ol class="steps">${STEPS.map((s, i) => `<li><div class="num">${roman[i]}</div><h3>${L(s.t)}</h3><p>${L(s.d)}</p></li>`).join('')}</ol>
  </div></section>

  <section class="night"><div class="wrap narrow">
    <div class="eyebrow">${tx('Per i tuoi ospiti', 'For your guests')}</div>
    <h2 class="h-l" style="margin-bottom:28px">${tx('Cosa trovano <em>quando arrivano</em>', 'What they find <em>when they arrive</em>')}</h2>
    <ul class="services">${L(GUEST_SERVICES).map(s => `<li>${esc(s)}</li>`).join('')}</ul>
  </div></section>

  <section id="proprietari-contatto"><div class="wrap narrow">
    <div class="eyebrow">${L(T.nav_contact)}</div>
    <h2 class="h-l">${tx('Raccontaci <em>la tua casa</em>', 'Tell us about <em>your home</em>')}</h2>
    <p class="lead">${tx('Scrivici o chiamaci per una prima valutazione della casa.', 'Write or call us for a first assessment of your home.')}</p>
    <div class="contact">
      <div class="row2"><span style="user-select:all">${PHONE}</span><button class="copybtn" type="button" data-copy="${PHONE}">${tx('Copia', 'Copy')}</button></div>
      <div class="row2"><span style="user-select:all">${MAIL}</span><button class="copybtn" type="button" data-copy="${MAIL}">${tx('Copia', 'Copy')}</button></div>
      <p class="note" style="margin-top:12px">${tx('Prototipo: nel sito qui ci sarà anche un modulo di contatto.', 'Prototype: the live site will also have a contact form here.')}</p>
    </div>
  </div></section>`;
}

/* Richiesta di prenotazione: non c'è un motore con disponibilità, solo un modulo che arriva via email. */
function bookSummary(a) {
  if (!a) return `<div class="eyebrow">${tx('Non hai ancora scelto?', 'Not sure yet?')}</div>
    <h3>${tx('Ti consigliamo noi', 'We’ll suggest one')}</h3>
    <p>${tx('Scrivici date e numero di ospiti: ti proponiamo le case libere più adatte.', 'Tell us your dates and how many guests: we’ll suggest the best available homes.')}</p>
    <p class="alt">${L(T.phone_label)}: <span class="sel2">${PHONE}</span><br>Email: <span class="sel2">${MAIL}</span></p>`;
  return `<img src="${cover(a)}" alt="">
    <div class="eyebrow">N. ${nn(a)} · ${esc(where(a))}</div>
    <h3>${esc(L(a.name))}</h3>
    <p>${esc(L(a.tag))}</p>
    <p class="meta">${pl(a.guests, 'guest1', 'guests')} · ${pl(a.beds, 'bedroom1', 'bedrooms')} · ${pl(a.baths, 'bath1', 'baths')}</p>
    <a class="textlink" href="#casa-${a.id}">${tx('Torna alla scheda', 'Back to the listing')}</a>`;
}
const bookTitle = a => a ? tx(`Prenota <em>${esc(L(a.name))}</em>`, `Book <em>${esc(L(a.name))}</em>`) : tx('Prenota <em>il tuo soggiorno</em>', 'Book <em>your stay</em>');
function pageBook(a) {
  const opt = o => `<option value="${o.id}"${a && a.id === o.id ? ' selected' : ''}>${esc(L(o.name))}</option>`;
  return `<section class="bookpage"><div class="wrap">
    <div class="bp-head">
      <div class="eyebrow">${tx('Richiesta di prenotazione', 'Booking request')}</div>
      <h1 class="h-l">${bookTitle(a)}</h1>
      <p class="lead">${tx('Indicaci le date e il numero di ospiti. Controlliamo la disponibilità e ti rispondiamo con il prezzo del soggiorno.', 'Tell us your dates and how many guests. We check availability and reply with the price of your stay.')}</p>
    </div>
    <div class="bp-grid">
      <form class="bform" novalidate>
        <label class="full">${tx('Appartamento', 'Apartment')}
          <select name="casa"><option value="">${tx('Non ho ancora scelto, consigliatemi voi', 'Not sure yet, please suggest one')}</option>${APTS.map(opt).join('')}</select></label>
        <label>${tx('Arrivo', 'Arrival')}<input type="date" name="arrivo" required></label>
        <label>${tx('Partenza', 'Departure')}<input type="date" name="partenza" required></label>
        <label>${tx('Ospiti', 'Guests')}<input type="number" name="ospiti" min="1" max="${a ? a.guests : 12}" value="2" required></label>
        <label>${tx('Nome e cognome', 'Full name')}<input type="text" name="nome" autocomplete="name" required></label>
        <label>Email<input type="email" name="email" autocomplete="email" required></label>
        <label><span>${tx('Telefono', 'Phone')} <small>${tx('facoltativo', 'optional')}</small></span><input type="tel" name="tel" autocomplete="tel"></label>
        <label class="full"><span>${tx('Messaggio', 'Message')} <small>${tx('facoltativo', 'optional')}</small></span><textarea name="msg" rows="4" placeholder="${tx('Orario di arrivo, culla, parcheggio, altre richieste', 'Arrival time, cot, parking, other requests')}"></textarea></label>
        <label class="full check"><input type="checkbox" name="privacy" required> <span>${tx('Ho letto l’informativa privacy e acconsento al trattamento dei dati per rispondere alla richiesta.', 'I have read the privacy notice and agree to my data being used to answer this request.')}</span></label>
        <div class="full send"><button class="btn teal" type="submit">${tx('Invia la richiesta', 'Send request')}</button><p class="err" hidden></p></div>
        <div class="full done" hidden></div>
      </form>
      <aside class="bsum">${bookSummary(a)}</aside>
    </div>
  </div></section>`;
}
function wireBook() {
  const f = $('.bform'); if (!f) return;
  f.casa.addEventListener('change', () => {
    const a = byId(f.casa.value);
    $('.bsum').innerHTML = bookSummary(a);
    $('.bp-head h1').innerHTML = bookTitle(a);
    f.ospiti.max = a ? a.guests : 12;
    history.replaceState(null, '', a ? '#prenota-' + a.id : '#prenota');
  });
  f.addEventListener('submit', e => {
    e.preventDefault();
    const err = $('.err', f);
    f.partenza.setCustomValidity(f.arrivo.value && f.partenza.value && f.partenza.value <= f.arrivo.value ? tx('La partenza deve essere dopo l’arrivo.', 'Departure must be after arrival.') : '');
    if (!f.checkValidity()) { err.hidden = false; err.textContent = tx('Compila date, ospiti, nome, email e il consenso alla privacy.', 'Please fill in dates, guests, name, email and the privacy consent.'); f.reportValidity(); return; }
    err.hidden = true;
    const d = $('.done', f); d.hidden = false;
    d.innerHTML = `<b>${tx('Grazie', 'Thank you')}, ${esc(f.nome.value.split(' ')[0])}.</b> ${tx('Prototipo: nel sito la richiesta arriva via email a Cristina, che risponde con disponibilità e prezzo.', 'Prototype: on the live site the request is emailed to Cristina, who replies with availability and price.')}`;
    $('.send', f).hidden = true;
  });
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
      tip.innerHTML = `<b>${esc(L(a.name))}</b>${esc(where(a))} · ${pl(a.guests, 'guest1', 'guests')}`;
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
  if (root.hasAttribute('data-sync')) root.querySelectorAll('.row, .card').forEach(c => {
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
  if (h === 'prenota') return { page: 'prenota' };
  if (h.startsWith('prenota-') && byId(h.slice(8))) return { page: 'prenota', id: h.slice(8) };
  if (h === 'proprietari-contatto') return { page: 'proprietari', anchor: h };
  return { page: 'home', anchor: h === 'home-chi' ? h : null };
}
function render(keepScroll) {
  const r = parse(); S.page = r.page; S.id = r.id || null;
  document.documentElement.lang = S.lang;
  const a = r.id ? byId(r.id) : null;
  const body = r.page === 'case' ? pageList() : r.page === 'casa' ? pageApt(a) : r.page === 'prenota' ? pageBook(a) : r.page === 'proprietari' ? pageOwners() : pageHome();
  $('#app').innerHTML = header() + `<main>${body}</main>` + footer();
  document.title = (r.page === 'prenota' ? tx('Prenota', 'Book') + ' · ' : '') + (a ? L(a.name) + ' · ' : r.page === 'case' ? L(T.nav_apts) + ' · ' : r.page === 'proprietari' ? L(T.nav_owners) + ' · ' : '') + 'EasyGuest';
  $('#app').querySelectorAll('[data-sync], .apt-body').forEach(wireMap);
  $('#app').querySelectorAll('[data-photo]').forEach(b => b.addEventListener('click', () => openLightbox(a, +b.dataset.photo)));
  wireBook();
  $('#app').querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => {
    try { navigator.clipboard.writeText(b.dataset.copy).then(() => { b.textContent = tx('Copiato', 'Copied'); }, () => {}); } catch (e) {}
  }));
  $('#app').querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
    S.lang = b.dataset.lang; try { localStorage.setItem('eg-proto-lang', S.lang); } catch (e) {}
    render(true);
  }));
  const burger = $('.burger');
  if (burger) burger.addEventListener('click', () => { S.menu = !S.menu; $('.top').classList.toggle('open', S.menu); burger.setAttribute('aria-expanded', S.menu); });
  $('#app').querySelectorAll('a[href="#contatti"]').forEach(l => l.addEventListener('click', e => {
    e.preventDefault(); S.menu = false; $('.top').classList.remove('open'); $('#contatti').scrollIntoView();
  }));
  if (r.anchor) { const el = document.getElementById(r.anchor); if (el) { el.scrollIntoView(); return; } }
  if (!keepScroll) window.scrollTo({ top: 0, behavior: 'instant' });
}
window.addEventListener('hashchange', () => { S.menu = false; render(); });
render();
