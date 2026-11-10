/**
 * Quando una scheda è abbastanza completa per comparire sul sito.
 * Nel pannello basta il nome per salvare: una scheda incompleta resta salvata ma non va online
 * finché non ha tutto quello che serve qui sotto. Usato dal sito (src/lib/content.ts)
 * e da npm run check (scripts/check-content.mjs), così le due regole non divergono.
 * CIN e CIR non sono richiesti: se ci sono vengono mostrati, se mancano npm run check lo segnala.
 */
export const MIN_FOTO = 3;

/** Nome del file di una foto, sia dal YAML ("01.jpg") sia da un'immagine già importata da Astro */
const chiave = (f) => (typeof f === 'string' ? f.replace(/^\.\//, '') : f?.src ?? '');

/** Foto della scheda senza doppioni, con la copertina per prima */
export function fotoUniche(d) {
  const tutte = [d.copertina, ...(d.foto ?? [])].filter(Boolean);
  const viste = new Set();
  return tutte.filter((f) => { const k = chiave(f); if (viste.has(k)) return false; viste.add(k); return true; });
}

/** Elenco di cosa manca perché la scheda vada online (vuoto = completa) */
export function mancanti(d) {
  const m = [];
  if (!d.nome?.it) m.push('nome');
  if (!d.copertina) m.push('copertina');
  const n = fotoUniche(d).length;
  if (n < MIN_FOTO) m.push(`foto (${n} su ${MIN_FOTO})`);
  if (!d.zona) m.push('zona');
  if (d.ospiti == null) m.push('ospiti');
  if (d.camere == null) m.push('camere');
  if (d.bagni == null) m.push('bagni');
  return m;
}
