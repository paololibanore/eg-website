/**
 * Schema dei contenuti di EasyGuest.
 *
 * Ogni appartamento è una cartella in src/content/apartments/<slug>/ con dentro
 * index.yaml (i dati) e le foto. Nella scheda si scrive solo il nome del file della foto.
 *
 * Questo schema è il "contratto" che protegge il sito: se una scheda contiene un valore
 * sbagliato (un servizio inesistente, una zona sconosciuta, una foto che non esiste), la build si
 * ferma con un messaggio in italiano e il sito online resta com'era.
 *
 * Obbligatorio è solo il nome in italiano: Cristina può salvare una scheda un po' alla volta.
 * Una scheda incompleta resta salvata ma non compare sul sito finché non ha quello che serve
 * (regola in src/lib/completezza.js; npm run check dice cosa manca).
 * CIN e CIR sono testo libero, senza controllo di formato.
 */
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import fs from 'node:fs';
import YAML from 'yaml';
import { puntoDa } from './lib/mappa-area.js';

/** Servizi ammessi. Le etichette IT/EN sono in src/lib/i18n.ts */
export const SERVIZI = [
  'vista-mole', 'terrazza', 'balcone', 'giardino', 'posto-auto', 'ascensore',
  'aria-condizionata', 'scrivania', 'lavastoviglie', 'lavatrice', 'asciugatrice',
  'wifi', 'tv', 'smart-tv', 'cucina', 'culla',
] as const;

/** Le zone ammesse sono le chiavi di src/content/zones.yaml */
const ZONE = Object.keys(YAML.parse(fs.readFileSync('src/content/zones.yaml', 'utf8'))) as [string, ...string[]];

/** Campo vuoto nel pannello ("" o null) = campo assente */
const vuoto = (v: unknown) => (v === null || (typeof v === 'string' && v.trim() === '') ? undefined : v);
const opz = <T extends z.ZodType>(t: T) => z.preprocess(vuoto, t.optional());

/** Testo in italiano e inglese, entrambi facoltativi (sul sito l'inglese mancante usa l'italiano) */
const testo = z.object({ it: opz(z.string().trim()), en: opz(z.string().trim()) });

/** Testo obbligatorio in italiano e inglese (quartieri) */
const testoCompleto = z.object({
  it: z.string().trim().min(1, 'Manca il testo in italiano'),
  en: z.string().trim().min(1, 'Manca il testo in inglese'),
});

/** Il CIR è numerico: se in YAML manca il virgolettato, gli zeri iniziali si perdono e li rimettiamo */
const cir = z.preprocess(
  (v) => (typeof v === 'number' ? String(v).padStart(11, '0') : vuoto(v)),
  z.string().trim().optional(),
);

const apartments = defineCollection({
  loader: glob({
    pattern: '*/index.yaml',
    base: './src/content/apartments',
    generateId: ({ entry }) => entry.split('/')[0], // l'id è il nome della cartella, es. "maison-chic"
  }),
  schema: ({ image }) => {
    /** Una foto della stessa cartella: Astro verifica che esista e la ottimizza in automatico */
    const foto = z.preprocess(
      (v) => (typeof v === 'string' && !/^\.{0,2}\//.test(v) ? `./${v}` : v),
      image(),
    );
    return z.object({
      pubblicato: z.boolean().default(true),
      ordine: z.number().int().default(99),
      nome: z.object({ it: z.string().trim().min(1, 'Manca il nome in italiano'), en: opz(z.string().trim()) }),
      sottotitolo: opz(testo),
      zona: opz(z.enum(ZONE, { error: `Zona non valida. Valori ammessi: ${ZONE.join(', ')}` })),
      indirizzo: opz(z.string()),
      /** punto scelto sulla mappa del pannello (GeoJSON come testo); serve per il pin sulla mappa del sito */
      posizione: opz(z.custom<string>((v) => puntoDa(v) !== null, 'Posizione non valida: va scelta sulla mappa del pannello')),
      ospiti: opz(z.number().int().min(1).max(16)),
      camere: opz(z.number().int().min(0).max(10)),
      bagni: opz(z.number().int().min(1).max(10)),
      metri_quadri: opz(z.number().int().positive()),
      servizi: z.preprocess(vuoto, z.array(z.enum(SERVIZI, { error: `Servizio non riconosciuto. Valori ammessi: ${SERVIZI.join(', ')}` })).default([])),
      codici: opz(z.object({ cin: opz(z.string().trim()), cir })),
      descrizione: opz(testo),
      copertina: opz(foto),
      foto: z.preprocess(vuoto, z.array(foto).default([])),
      link_prenotazione: opz(z.url()),
    });
  },
});

const zones = defineCollection({
  loader: file('src/content/zones.yaml'),
  schema: z.object({ nome: testoCompleto, descrizione: testoCompleto }),
});

/** Gli appartamenti esistenti sono le cartelle di src/content/apartments con un index.yaml */
const SLUG = fs.readdirSync('src/content/apartments')
  .filter((d) => fs.existsSync(`src/content/apartments/${d}/index.yaml`)) as [string, ...string[]];
const slug = z.enum(SLUG, { error: `Appartamento inesistente. Valori ammessi: ${SLUG.join(', ')}` });

/**
 * Vetrina: quali appartamenti danno le foto in apertura di home e pagina proprietari, la foto
 * di "Chi siamo" e le case in evidenza in home. Si usa la copertina della scheda scelta.
 * Se una scheda scelta non è online (nascosta o incompleta) il sito usa un'altra scheda
 * e npm run check lo segnala.
 */
const vetrina = defineCollection({
  loader: file('src/content/vetrina.yaml', { parser: (text) => [{ id: 'vetrina', ...YAML.parse(text) }] }),
  schema: z.object({
    hero_home: slug,
    chi_siamo: slug,
    hero_proprietari: slug,
    in_evidenza: z.array(slug).max(6, 'Le case in evidenza sono al massimo 6').default([]),
  }),
});

export const collections = { apartments, zones, vetrina };
