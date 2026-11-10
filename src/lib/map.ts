/**
 * Mappa del centro di Torino: base statica generata da OpenStreetMap (public/mappa/centro.svg,
 * npm run mappa), con sopra nomi dei luoghi e pin disegnati dal sito. Nessun servizio esterno.
 *
 * La posizione di ogni appartamento è nel campo "posizione" della scheda (si sceglie sulla mappa del
 * pannello). Un appartamento senza posizione, o fuori dall'area, non compare sulla mappa ma resta nell'elenco.
 */
export { BOX, MW, MH, project } from './mappa-area.js';

/** Nomi dei luoghi sulla mappa: [lat, lng, nome, spostamento x, spostamento y] */
export const LUOGHI: [number, number, string, number, number][] = [
  [45.0712, 7.6852, 'Piazza Castello', 16, 24], [45.0677, 7.6825, 'Piazza San Carlo', -50, -10], [45.069, 7.6932, 'Mole', 14, -14],
  [45.0623, 7.6785, 'Porta Nuova', -34, 30], [45.078, 7.6765, 'Quadrilatero', -36, -18], [45.065, 7.6965, 'Piazza Vittorio', -30, 30],
  [45.07, 7.7046, 'Po', 8, 0], [45.0598, 7.6935, 'Valentino', -20, -6], [45.0738, 7.699, 'Vanchiglia', -6, -8],
  [45.0755, 7.6872, 'Giardini Reali', -34, 0], [45.0585, 7.676, 'San Salvario', -10, 0],
];
