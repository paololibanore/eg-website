import { getCollection, type CollectionEntry } from 'astro:content';
import { mancanti, fotoUniche } from './completezza.js';
import { puntoDa } from './mappa-area.js';

type Entry = CollectionEntry<'apartments'>;
type Data = Entry['data'];
type Testo = { it: string; en: string };
type Foto = NonNullable<Data['copertina']>;

/** Scheda pronta per il sito: campi essenziali presenti, testi inglesi completati con l'italiano */
export type Apt = Omit<Entry, 'data'> & {
  data: Omit<Data, 'nome' | 'sottotitolo' | 'descrizione' | 'zona' | 'ospiti' | 'camere' | 'bagni' | 'copertina' | 'codici'> & {
    nome: Testo; sottotitolo: Testo; descrizione: Testo;
    zona: NonNullable<Data['zona']>; ospiti: number; camere: number; bagni: number;
    copertina: Foto; codici: { cin?: string; cir?: string };
    /** tutte le foto senza doppioni, copertina per prima */
    galleria: Foto[];
    /** [lat, lng] dal campo posizione, se c'è */
    punto?: [number, number];
  };
};

const testo = (t?: { it?: string; en?: string }): Testo => ({ it: t?.it ?? '', en: t?.en || t?.it || '' });

/**
 * Appartamenti da mostrare sul sito: pubblicati e completi, nell'ordine del campo "ordine".
 * Le schede incomplete restano salvate ma non compaiono (npm run check dice cosa manca).
 */
export async function appartamenti(): Promise<Apt[]> {
  const all = await getCollection('apartments', ({ data }) => data.pubblicato && mancanti(data).length === 0);
  return all
    .sort((a, b) => a.data.ordine - b.data.ordine)
    .map((a) => ({
      ...a,
      data: {
        ...a.data,
        nome: { it: a.data.nome.it, en: a.data.nome.en || a.data.nome.it },
        sottotitolo: testo(a.data.sottotitolo),
        descrizione: testo(a.data.descrizione),
        codici: a.data.codici ?? {},
        galleria: fotoUniche(a.data) as Foto[],
        punto: puntoDa(a.data.posizione) ?? undefined,
      } as Apt['data'],
    }));
}

/** Scelte della vetrina (src/content/vetrina.yaml) */
export async function vetrina() {
  const [v] = await getCollection('vetrina');
  return v.data;
}

export async function zone() {
  const z = await getCollection('zones');
  return Object.fromEntries(z.map((e) => [e.id, e.data]));
}
