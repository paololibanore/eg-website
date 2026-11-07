/**
 * Schema dei contenuti di EasyGuest.
 *
 * Ogni appartamento è una cartella in src/content/apartments/<slug>/ con dentro
 * index.yaml (i dati) e le foto. Nella scheda si scrive solo il nome del file della foto.
 *
 * Questo schema è il "contratto" che protegge il sito: se una scheda contiene un valore
 * sbagliato (un CIN malformato, un servizio inesistente, una foto mancante), la build si ferma
 * con un messaggio in italiano e il sito online resta com'era.
 */
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import fs from 'node:fs';
import YAML from 'yaml';

/** Servizi ammessi. Le etichette IT/EN sono in src/lib/i18n.ts */
export const SERVIZI = [
  'vista-mole', 'terrazza', 'balcone', 'giardino', 'posto-auto', 'ascensore',
  'aria-condizionata', 'scrivania', 'lavastoviglie', 'lavatrice', 'asciugatrice',
  'wifi', 'tv', 'smart-tv', 'cucina', 'culla',
] as const;

/** Le zone ammesse sono le chiavi di src/content/zones.yaml */
const ZONE = Object.keys(YAML.parse(fs.readFileSync('src/content/zones.yaml', 'utf8'))) as [string, ...string[]];

const testo = z.object({
  it: z.string().trim().min(1, 'Manca il testo in italiano'),
  en: z.string().trim().min(1, 'Manca il testo in inglese'),
});

/** Il CIR è di 11 cifre: se in YAML manca il virgolettato, gli zeri iniziali si perdono e li rimettiamo */
const cir = z.preprocess(
  (v) => (typeof v === 'number' ? String(v).padStart(11, '0') : v),
  z.string().regex(/^\d{11}$/, 'CIR non valido: servono 11 cifre (es. "00127208104")'),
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
    return z
    .object({
      pubblicato: z.boolean().default(true),
      ordine: z.number().int().default(99),
      nome: testo,
      sottotitolo: testo,
      zona: z.enum(ZONE, { error: `Zona non valida. Valori ammessi: ${ZONE.join(', ')}` }),
      indirizzo: z.string().optional().default(''),
      ospiti: z.number().int().min(1).max(16),
      camere: z.number().int().min(0).max(10),
      bagni: z.number().int().min(1).max(10),
      metri_quadri: z.number().int().positive().optional(),
      servizi: z.array(z.enum(SERVIZI, { error: `Servizio non riconosciuto. Valori ammessi: ${SERVIZI.join(', ')}` })).min(1),
      codici: z.object({
        cin: z.string().regex(/^IT\d{6}[A-Z]\d[A-Z0-9]{8}$/, 'CIN non valido: formato atteso IT001272C2 + 8 caratteri (es. IT001272C2R39WMTD5)'),
        cir,
      }),
      descrizione: testo,
      copertina: foto,
      foto: z.array(foto).min(3, 'Servono almeno 3 foto'),
      link_prenotazione: z.url().optional(),
    })
    .superRefine((a, ctx) => {
      const key = (f: unknown) => (typeof f === 'string' ? f : (f as { src: string }).src);
      if (!a.foto.some((f) => key(f) === key(a.copertina))) {
        ctx.addIssue({ code: 'custom', path: ['copertina'], message: 'La copertina deve essere anche nella lista "foto"' });
      }
    });
  },
});

const zones = defineCollection({
  loader: file('src/content/zones.yaml'),
  schema: z.object({ nome: testo, descrizione: testo }),
});

export const collections = { apartments, zones };
