#!/usr/bin/env node
/**
 * Riscrive tutte le schede nello stesso formato YAML usato dal pannello di gestione.
 * Così una modifica fatta dal pannello, da Claude o a mano produce differenze minime
 * e leggibili nella cronologia. Lanciato in automatico da "npm run check".
 */
import fs from 'node:fs';
import YAML from 'yaml';

const dir = 'src/content/apartments';
let cambiati = 0;
for (const d of fs.readdirSync(dir)) {
  const p = `${dir}/${d}/index.yaml`;
  if (!fs.existsSync(p)) continue;
  const prima = fs.readFileSync(p, 'utf8');
  const dopo = YAML.stringify(YAML.parse(prima));
  if (dopo !== prima) { fs.writeFileSync(p, dopo); cambiati++; }
}
if (cambiati) console.log(`Formato uniformato in ${cambiati} schede`);
