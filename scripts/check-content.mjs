#!/usr/bin/env node
/**
 * Controllo rapido dei contenuti, da lanciare prima di pubblicare (npm run check).
 * "astro sync" ha già validato ogni scheda con lo schema di src/content.config.ts:
 * se arriviamo qui, i dati sono validi. Questo script stampa un riepilogo e segnala
 * le foto caricate ma non usate da nessuna scheda.
 */
import fs from 'node:fs';
import YAML from 'yaml';

const dir = 'src/content/apartments';
const schede = fs.readdirSync(dir).filter((d) => fs.existsSync(`${dir}/${d}/index.yaml`))
  .map((d) => ({ id: d, ...YAML.parse(fs.readFileSync(`${dir}/${d}/index.yaml`, 'utf8')) }));
const orfane = schede.flatMap((s) => {
  const usate = new Set([s.copertina, ...(s.foto ?? [])].map((f) => String(f).split('/').pop()));
  return fs.readdirSync(`${dir}/${s.id}`).filter((f) => f !== 'index.yaml' && !usate.has(f)).map((f) => `${s.id}/${f}`);
});

console.log('\n✓ Tutte le schede rispettano lo schema\n');
console.log('  stato   ordine  ospiti  foto  scheda');
for (const s of schede.sort((a, b) => (a.ordine ?? 99) - (b.ordine ?? 99))) {
  console.log(`  ${s.pubblicato === false ? 'nascosta' : 'online  '} ${String(s.ordine ?? '-').padStart(4)}  ${String(s.ospiti).padStart(6)}  ${String(s.foto?.length ?? 0).padStart(4)}  ${s.id}`);
}
console.log(`\n  ${schede.filter((s) => s.pubblicato !== false).length} online su ${schede.length}`);
if (orfane.length) console.log(`\n⚠ Foto non usate da nessuna scheda (si possono cancellare):\n  ${orfane.join('\n  ')}`);
console.log('');
