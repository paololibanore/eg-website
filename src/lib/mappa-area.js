/**
 * Area e proiezione della mappa del centro di Torino.
 * Condivisa dal sito (src/lib/map.ts) e dallo script che genera la base (scripts/mappa-centro.mjs):
 * se si allarga l'area, va rigenerata la base con npm run mappa.
 */
export const BOX = { n: 45.08, s: 45.0555, w: 7.668, e: 7.706 };
export const MW = 800;
export const MH = Math.round((MW * ((BOX.n - BOX.s) * 111)) / ((BOX.e - BOX.w) * 78.7));
/** [lat, lng] → [x, y] nel riquadro MW × MH */
export const project = (lat, lng) => [((lng - BOX.w) / (BOX.e - BOX.w)) * MW, ((BOX.n - lat) / (BOX.n - BOX.s)) * MH];

/**
 * Coordinate [lat, lng] dal campo "posizione" della scheda.
 * Il pannello (campo mappa di Sveltia) salva un punto GeoJSON come testo:
 * '{"type":"Point","coordinates":[7.6932,45.0681]}' (prima longitudine, poi latitudine).
 * Restituisce null se il valore manca o non è un punto valido.
 */
export function puntoDa(v) {
  let g = v;
  if (typeof g === 'string') { try { g = JSON.parse(g); } catch { return null; } }
  const c = g?.type === 'Point' ? g.coordinates : null;
  if (!Array.isArray(c) || c.length < 2) return null;
  const [lng, lat] = c.map(Number);
  return Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180 ? [lat, lng] : null;
}
/** true se il punto cade nell'area disegnata della mappa */
export const nellArea = ([lat, lng]) => lat <= BOX.n && lat >= BOX.s && lng >= BOX.w && lng <= BOX.e;
