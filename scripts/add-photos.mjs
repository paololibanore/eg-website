#!/usr/bin/env node
/**
 * Aggiunge foto a una scheda appartamento.
 *
 *   npm run foto -- <slug> <foto1.jpg> [foto2.jpg ...] [--copertina]
 *
 * - ridimensiona ogni foto (lato lungo max 2000 px, JPEG qualità 82) e corregge la rotazione
 * - la salva nella cartella dell'appartamento con un nome progressivo: 10.jpg, 11.jpg ...
 * - la aggiunge in fondo alla lista "foto" del file YAML, senza toccare gli altri campi
 * - con --copertina la prima foto aggiunta diventa anche la copertina
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import YAML from 'yaml';

const args = process.argv.slice(2);
const copertina = args.includes('--copertina');
const [slug, ...files] = args.filter((a) => a !== '--copertina');
const fotoDir = `src/content/apartments/${slug}`;
const yamlPath = `${fotoDir}/index.yaml`;

if (!slug || !files.length) { console.error('Uso: npm run foto -- <slug> <foto1.jpg> [foto2.jpg ...] [--copertina]'); process.exit(1); }
if (!fs.existsSync(yamlPath)) { console.error(`Scheda non trovata: ${yamlPath}`); process.exit(1); }

const doc = YAML.parseDocument(fs.readFileSync(yamlPath, 'utf8'));
const lista = doc.get('foto', true);
const esistenti = fs.readdirSync(fotoDir).filter((f) => /^\d+\.jpe?g$/i.test(f));
let n = Math.max(0, ...esistenti.map((f) => parseInt(f, 10)));

const aggiunte = [];
for (const src of files) {
  if (!fs.existsSync(src)) { console.error(`File non trovato: ${src}`); process.exit(1); }
  n += 1;
  const nome = `${String(n).padStart(2, '0')}.jpg`;
  const info = await sharp(src).rotate().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(fotoDir, nome));
  lista.add(nome);
  aggiunte.push(nome);
  console.log(`+ ${path.basename(src)} → ${fotoDir}/${nome} (${info.width}×${info.height}, ${Math.round(info.size / 1024)} kB)`);
}
if (copertina) { doc.set('copertina', aggiunte[0]); console.log(`copertina → ${aggiunte[0]}`); }
fs.writeFileSync(yamlPath, YAML.stringify(doc.toJS())); // stesso formato del pannello
console.log(`Scheda aggiornata: ${yamlPath} (${lista.items.length} foto)`);
