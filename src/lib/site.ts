/**
 * Il sito è "live" solo nella build di produzione destinata al dominio definitivo.
 * In tutti gli altri casi (indirizzi di prova, anteprime dei rami, build in locale)
 * le pagine sono marcate noindex e robots.txt blocca i motori di ricerca, così la versione
 * di prova non compete su Google con il sito attuale.
 *
 * Cloudflare: si imposta SITE_LIVE=true nelle variabili di build del progetto solo al go-live.
 * Le anteprime dei rami restano comunque non indicizzabili: WORKERS_CI_BRANCH (impostata da
 * Cloudflare durante la build) deve essere main.
 * Netlify, finché resta attivo: CONTEXT e URL sono variabili impostate da Netlify durante la build.
 */
export const LIVE_URL = 'https://www.easyguest.it';

const cloudflare = process.env.SITE_LIVE === 'true' && (process.env.WORKERS_CI_BRANCH ?? 'main') === 'main';
const netlify = process.env.CONTEXT === 'production' && (process.env.URL ?? '').replace(/\/$/, '') === LIVE_URL;

export const LIVE = cloudflare || netlify;
