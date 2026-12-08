#!/usr/bin/env node
/**
 * Controllo rapido dei contenuti, da lanciare prima di pubblicare (npm run check).
 * "astro sync" ha già validato ogni scheda con lo schema di src/content.config.ts:
 * se arriviamo qui, i dati sono validi. Questo script stampa un riepilogo:
 * - quali schede sono online, nascoste o incomplete (e cosa manca per andare online);
 * - avvisi non bloccanti: CIN/CIR mancanti o con un formato insolito, posizione mancante o fuori
 *   dall'area della mappa, testi inglesi mancanti;
 * - le foto caricate ma non usate da nessuna scheda.
 */
import fs from 'node:fs';
import YAML from 'yaml';
import { mancanti } from '../src/lib/completezza.js';
import { puntoDa, nellArea } from '../src/lib/mappa-area.js';

const dir = 'src/content/apartments';
const schede = fs.readdirSync(dir).filter((d) => fs.existsSync(`${dir}/${d}/index.yaml`))
  .map((d) => ({ id: d, ...YAML.parse(fs.readFileSync(`${dir}/${d}/index.yaml`, 'utf8')) }));
const orfane = schede.flatMap((s) => {
  const usate = new Set([s.copertina, ...(s.foto ?? [])].filter(Boolean).map((f) => String(f).split('/').pop()));
  return fs.readdirSync(`${dir}/${s.id}`).filter((f) => f !== 'index.yaml' && !usate.has(f)).map((f) => `${s.id}/${f}`);
});

const stato = (s) => (s.pubblicato === false ? 'nascosta  ' : mancanti(s).length ? 'incompleta' : 'online    ');
console.log('\n✓ Tutte le schede rispettano lo schema\n');
console.log('  stato       ordine  ospiti  foto  scheda');
for (const s of schede.sort((a, b) => (a.ordine ?? 99) - (b.ordine ?? 99))) {
  console.log(`  ${stato(s)} ${String(s.ordine ?? '-').padStart(5)}  ${String(s.ospiti ?? '-').padStart(6)}  ${String(s.foto?.length ?? 0).padStart(4)}  ${s.id}`);
}
const online = schede.filter((s) => s.pubblicato !== false && !mancanti(s).length).length;
console.log(`\n  ${online} online su ${schede.length}`);

const incomplete = schede.filter((s) => s.pubblicato !== false && mancanti(s).length);
if (incomplete.length) {
  console.log('\n⚠ Schede non ancora online perché incomplete:');
  for (const s of incomplete) console.log(`  ${s.id}: mancano ${mancanti(s).join(', ')}`);
}

const avvisi = schede.filter((s) => s.pubblicato !== false).flatMap((s) => {
  const a = [];
  const cin = s.codici?.cin ? String(s.codici.cin).trim() : '';
  const cir = s.codici?.cir != null ? String(s.codici.cir).trim() : '';
  if (!cin) a.push('manca il CIN');
  else if (!/^IT\d{6}[A-Z]\d[A-Z0-9]{8}$/.test(cin)) a.push(`CIN con formato insolito (${cin})`);
  if (!cir) a.push('manca il CIR');
  else if (!/^\d{11}$/.test(cir)) a.push(`CIR con formato insolito (${cir})`);
  const punto = puntoDa(s.posizione);
  if (!punto) a.push('manca la posizione: non compare sulla mappa');
  else if (!nellArea(punto)) a.push("posizione fuori dall'area della mappa: non compare (si allarga con npm run mappa)");
  for (const k of ['nome', 'sottotitolo', 'descrizione']) if (s[k]?.it && !s[k]?.en) a.push(`manca ${k} in inglese (si usa l'italiano)`);
  return a.map((x) => `${s.id}: ${x}`);
});
// Vetrina: le schede scelte devono essere online, altrimenti il sito ne usa un'altra
const vetrina = YAML.parse(fs.readFileSync('src/content/vetrina.yaml', 'utf8')) ?? {};
const onlineIds = new Set(schede.filter((s) => s.pubblicato !== false && !mancanti(s).length).map((s) => s.id));
const posti = { hero_home: 'foto in apertura della home', chi_siamo: 'foto di "Chi siamo"', hero_proprietari: 'foto in apertura della pagina proprietari' };
for (const [k, label] of Object.entries(posti)) {
  if (vetrina[k] && !onlineIds.has(vetrina[k])) avvisi.push(`vetrina: ${label} da ${vetrina[k]}, che non è online: il sito usa un'altra scheda`);
}
for (const id of vetrina.in_evidenza ?? []) {
  if (!onlineIds.has(id)) avvisi.push(`vetrina: ${id} è tra le case in evidenza ma non è online: viene saltata`);
}

if (avvisi.length) console.log(`\n⚠ Da controllare (non blocca la pubblicazione):\n  ${avvisi.join('\n  ')}`);
if (orfane.length) console.log(`\n⚠ Foto non usate da nessuna scheda (si possono cancellare):\n  ${orfane.join('\n  ')}`);
console.log('');
