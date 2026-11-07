import { getCollection } from 'astro:content';

/** Appartamenti pubblicati, nell'ordine scelto nel campo "ordine" */
export async function appartamenti() {
  const all = await getCollection('apartments', ({ data }) => data.pubblicato);
  return all.sort((a, b) => a.data.ordine - b.data.ordine);
}

export async function zone() {
  const z = await getCollection('zones');
  return Object.fromEntries(z.map((e) => [e.id, e.data]));
}
