#!/usr/bin/env node
/**
 * Controllo del peso delle foto delle schede.
 * Gira prima di ogni build (npm run build) e in npm run check: se una foto supera il limite,
 * si ferma con un messaggio in italiano e il sito online resta com'era.
 *
 * Perché: le foto stanno nel repository git, che conserva per sempre ogni versione.
 * Foto già ridotte (circa 250 kB) lo tengono leggero; foto originali dal telefono (3–8 MB) no.
 * Per ridurre una foto: npm run foto -- <slug> foto.jpg (la riduce a 2000 px e la comprime).
 */
import fs from 'node:fs';
import path from 'node:path';

const LIMITE = 1024 * 1024; // 1 MB
const dir = 'src/content/apartments';
const FOTO = /\.(jpe?g|png|webp|avif|gif|heic)$/i;

const troppo = fs.readdirSync(dir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .flatMap((d) => fs.readdirSync(path.join(dir, d.name))
    .filter((f) => FOTO.test(f))
    .map((f) => ({ file: `${d.name}/${f}`, kb: Math.round(fs.statSync(path.join(dir, d.name, f)).size / 1024) })))
  .filter((f) => f.kb * 1024 > LIMITE);

if (troppo.length) {
  console.error(`\n✗ Foto troppo pesanti (limite ${LIMITE / 1024 / 1024} MB):`);
  for (const f of troppo) console.error(`  ${f.file}  ${f.kb} kB`);
  console.error('\n  Riducile prima di pubblicarle, per esempio con:');
  console.error('  npm run foto -- <slug> percorso/della/foto.jpg\n');
  process.exit(1);
}
console.log(`✓ Foto entro ${LIMITE / 1024 / 1024} MB`);
