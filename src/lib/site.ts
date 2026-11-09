/**
 * Il sito è "live" solo quando Netlify lo pubblica in produzione sul dominio definitivo.
 * In tutti gli altri casi (indirizzo di prova *.netlify.app, anteprime, build in locale)
 * le pagine sono marcate noindex e robots.txt blocca i motori di ricerca, così la versione
 * di prova non compete su Google con il sito attuale.
 * CONTEXT e URL sono variabili impostate da Netlify durante la build.
 */
export const LIVE_URL = 'https://www.easyguest.it';
export const LIVE = process.env.CONTEXT === 'production' && (process.env.URL ?? '').replace(/\/$/, '') === LIVE_URL;
