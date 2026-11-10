#!/usr/bin/env node
/**
 * Genera la base della mappa del centro (public/mappa/centro.svg) dai dati di OpenStreetMap:
 * vie, piazze pedonali, giardini, Po e Dora, nei colori del sito. Va rilanciato solo se cambia
 * l'area (src/lib/mappa-area.js) o lo stile qui sotto:  npm run mappa
 * Scarica i dati da Overpass API; con  npm run mappa -- dati.json  usa un file già scaricato.
 * Nomi dei luoghi e pin non sono qui: li disegna il sito sopra questa base (src/components/Map.astro).
 * Dati © OpenStreetMap contributors, licenza ODbL: la dicitura va mostrata sotto la mappa.
 */
import fs from 'node:fs';
import { BOX, MW, MH, project } from '../src/lib/mappa-area.js';

const COLORI = { isolati: '#E3E3DF', parchi: '#D8E0D2', acqua: '#B9D6DB', piazze: '#F7F6F2', vie: '#F7F6F2', principali: '#FFFFFF' };
/** Larghezza delle vie per tipo (in unità della mappa, larga 800) */
const LARGHEZZE = { primary: 9, trunk: 9, primary_link: 6, secondary: 7.5, secondary_link: 5, tertiary: 6, tertiary_link: 4.5,
  residential: 4.2, unclassified: 4.2, living_street: 4, pedestrian: 4.2 };
const PRINCIPALI = new Set(['primary', 'trunk', 'secondary']);

async function scarica() {
  const m = 0.002, b = `${BOX.s - m},${BOX.w - m},${BOX.n + m},${BOX.e + m}`, w = `${BOX.s - 0.01},${BOX.w - 0.01},${BOX.n + 0.01},${BOX.e + 0.01}`;
  const q = `[out:json][timeout:90];(way["highway"~"^(${Object.keys(LARGHEZZE).join('|')})$"](${b});way["natural"="water"](${w});relation["natural"="water"](${w});way["leisure"~"^(park|garden)$"](${b});relation["leisure"="park"](${b});way["place"="square"](${b});way["highway"="pedestrian"]["area"="yes"](${b}););out geom;`;
  // server principale e alternativo, con qualche tentativo: Overpass a volte rifiuta richieste ravvicinate
  const server = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter'];
  for (let tentativo = 0; tentativo < 4; tentativo++) {
    const url = server[tentativo % server.length];
    try {
      const r = await fetch(url, { method: 'POST', body: new URLSearchParams({ data: q }), headers: { 'User-Agent': 'easyguest-site/mappa-centro' }, signal: AbortSignal.timeout(120000) });
      if (r.ok) return r.json();
      console.error(`  ${url} ha risposto ${r.status}, riprovo…`);
    } catch (err) {
      console.error(`  ${url} non raggiungibile (${err.cause?.code ?? err.message}), riprovo…`);
    }
    await new Promise((ok) => setTimeout(ok, 5000 * (tentativo + 1)));
  }
  throw new Error('Overpass non raggiungibile: riprova più tardi, o passa un file già scaricato (npm run mappa -- dati.json)');
}

const file = process.argv[2];
const dati = file ? JSON.parse(fs.readFileSync(file, 'utf8')) : await scarica();

const dentro = (g, m = 60) => g.some(({ lat, lon }) => { const [x, y] = project(lat, lon); return x > -m && x < MW + m && y > -m && y < MH + m; });
function tracciato(g, chiudi = false, tol = 0.7) {
  const pts = [];
  for (const { lat, lon } of g) {
    const [x, y] = project(lat, lon);
    const p = pts.at(-1);
    if (p && Math.abs(x - p[0]) < tol && Math.abs(y - p[1]) < tol) continue;
    pts.push([x, y]);
  }
  if (pts.length < 2) return '';
  return 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L') + (chiudi ? 'Z' : '');
}
/** I contorni delle relazioni OSM arrivano a pezzi: li unisce in anelli chiusi */
function anelli(pezzi) {
  const k = (p) => `${p.lat.toFixed(7)},${p.lon.toFixed(7)}`;
  const resto = pezzi.map((g) => [...g]), out = [];
  while (resto.length) {
    let a = resto.shift(), trovato = true;
    while (k(a[0]) !== k(a.at(-1)) && trovato) {
      trovato = false;
      for (let i = 0; i < resto.length; i++) {
        const s = resto[i];
        if (k(s[0]) === k(a.at(-1))) a = [...a, ...s.slice(1)];
        else if (k(s.at(-1)) === k(a.at(-1))) a = [...a, ...s.slice(0, -1).reverse()];
        else if (k(s.at(-1)) === k(a[0])) a = [...s.slice(0, -1), ...a];
        else if (k(s[0]) === k(a[0])) a = [...s.slice(1).reverse(), ...a];
        else continue;
        resto.splice(i, 1); trovato = true; break;
      }
    }
    out.push(a);
  }
  return out;
}

const strati = { acqua: [], parchi: [], piazze: [], vie: new Map(), principali: new Map() };
for (const e of dati.elements) {
  const t = e.tags ?? {};
  if (e.type === 'way' && e.geometry && dentro(e.geometry)) {
    const h = t.highway;
    if (t.natural === 'water') strati.acqua.push(tracciato(e.geometry, true, 0.4));
    else if (t.leisure === 'park' || t.leisure === 'garden') strati.parchi.push(tracciato(e.geometry, true));
    else if (t.place === 'square' || (h === 'pedestrian' && t.area === 'yes')) strati.piazze.push(tracciato(e.geometry, true));
    else if (LARGHEZZE[h]) {
      const s = PRINCIPALI.has(h) ? strati.principali : strati.vie, w = LARGHEZZE[h];
      s.set(w, [...(s.get(w) ?? []), tracciato(e.geometry)]);
    }
  } else if (e.type === 'relation') {
    const dove = t.natural === 'water' ? strati.acqua : strati.parchi;
    for (const ruolo of ['outer', 'inner']) {
      const pezzi = (e.members ?? []).filter((m) => m.role === ruolo && m.geometry).map((m) => m.geometry);
      for (const a of anelli(pezzi)) if (dentro(a)) dove.push(tracciato(a, true, 0.4));
    }
  }
}
const linee = (m, colore) => [...m].sort(([a], [b]) => a - b)
  .map(([w, d]) => `<path fill="none" stroke="${colore}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d.filter(Boolean).join(' ')}"/>`).join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MW} ${MH}" width="${MW}" height="${MH}">
<!-- Base della mappa del centro di Torino, generata da scripts/mappa-centro.mjs. Dati © OpenStreetMap contributors (ODbL). -->
<rect width="${MW}" height="${MH}" fill="${COLORI.isolati}"/>
<path fill="${COLORI.parchi}" fill-rule="evenodd" d="${strati.parchi.filter(Boolean).join(' ')}"/>
<path fill="${COLORI.acqua}" fill-rule="evenodd" d="${strati.acqua.filter(Boolean).join(' ')}"/>
<path fill="${COLORI.piazze}" d="${strati.piazze.filter(Boolean).join(' ')}"/>
${linee(strati.vie, COLORI.vie)}
${linee(strati.principali, COLORI.principali)}
</svg>
`;
fs.writeFileSync('public/mappa/centro.svg', svg);
console.log(`✓ public/mappa/centro.svg · ${Math.round(svg.length / 1024)} kB · ${dati.elements.length} elementi OSM`);
