export type Lang = 'it' | 'en';

/** Percorsi delle pagine nelle due lingue */
export const routes = {
  home: { it: '/', en: '/en/' },
  list: { it: '/appartamenti/', en: '/en/apartments/' },
  apt: { it: (slug: string) => `/appartamenti/${slug}/`, en: (slug: string) => `/en/apartments/${slug}/` },
};

export const SERVIZI_LABEL: Record<string, { it: string; en: string }> = {
  'vista-mole': { it: 'Vista sulla Mole', en: 'View of the Mole' },
  terrazza: { it: 'Terrazza', en: 'Terrace' },
  balcone: { it: 'Balcone', en: 'Balcony' },
  giardino: { it: 'Giardino', en: 'Garden' },
  'posto-auto': { it: 'Posto auto gratuito', en: 'Free parking space' },
  ascensore: { it: 'Ascensore', en: 'Lift' },
  'aria-condizionata': { it: 'Aria condizionata', en: 'Air conditioning' },
  scrivania: { it: 'Area smart working', en: 'Workspace' },
  lavastoviglie: { it: 'Lavastoviglie', en: 'Dishwasher' },
  lavatrice: { it: 'Lavatrice', en: 'Washing machine' },
  asciugatrice: { it: 'Asciugatrice', en: 'Dryer' },
  wifi: { it: 'Wi‑Fi', en: 'Wi‑Fi' },
  tv: { it: 'TV', en: 'TV' },
  'smart-tv': { it: 'Smart TV', en: 'Smart TV' },
  cucina: { it: 'Cucina attrezzata', en: 'Equipped kitchen' },
  culla: { it: 'Culla per neonati', en: 'Baby cot' },
};

export const ui = {
  it: {
    nav_apts: 'Appartamenti', nav_owners: 'Per i proprietari', nav_contact: 'Contatti',
    guests: (n: number) => `${n} ${n === 1 ? 'ospite' : 'ospiti'}`,
    bedrooms: (n: number) => `${n} ${n === 1 ? 'camera' : 'camere'}`,
    baths: (n: number) => `${n} ${n === 1 ? 'bagno' : 'bagni'}`,
    count: (n: number) => `${n} ${n === 1 ? 'appartamento' : 'appartamenti'}`,
    services: 'Servizi', area: 'La zona', codes: 'Codici identificativi',
    codes_note: 'Codice Identificativo Nazionale e Codice Identificativo Regionale, obbligatori per gli affitti brevi.',
    book: 'Verifica disponibilità', write: 'Scrivi a Cristina', all: 'Tutti gli appartamenti', back: 'Tutti gli appartamenti',
    hero_kicker: 'Property manager boutique · Torino, dal 2015',
    hero_title: 'Case scelte a Torino, seguite una per una',
    hero_lead: 'EasyGuest è un property manager boutique torinese, tra i primi in città. Dal 2015 scegliamo e seguiamo di persona gli appartamenti in centro, e accogliamo gli ospiti a qualunque ora.',
    featured: 'In evidenza', list_title: 'Appartamenti a Torino',
    list_lead: 'Case intere con cucina, nel centro della città. Ogni appartamento è seguito di persona.',
    photos: 'foto', switch: 'English', more: 'Altri appartamenti nella zona',
    rights: 'Torino', piemonte: 'EasyGuest opera esclusivamente in Piemonte.',
  },
  en: {
    nav_apts: 'Apartments', nav_owners: 'For owners', nav_contact: 'Contact',
    guests: (n: number) => `${n} ${n === 1 ? 'guest' : 'guests'}`,
    bedrooms: (n: number) => `${n} ${n === 1 ? 'bedroom' : 'bedrooms'}`,
    baths: (n: number) => `${n} ${n === 1 ? 'bath' : 'baths'}`,
    count: (n: number) => `${n} ${n === 1 ? 'apartment' : 'apartments'}`,
    services: 'Amenities', area: 'The area', codes: 'Registration codes',
    codes_note: 'National and regional identification codes, required by Italian law for short‑term rentals.',
    book: 'Check availability', write: 'Message Cristina', all: 'All apartments', back: 'All apartments',
    hero_kicker: 'Boutique property manager · Turin, since 2015',
    hero_title: 'Hand‑picked homes in Turin, each one cared for in person',
    hero_lead: 'EasyGuest is a boutique property manager in Turin, one of the first in the city. Since 2015 we have chosen and personally looked after apartments in the centre, and we welcome guests at any hour.',
    featured: 'Featured', list_title: 'Apartments in Turin',
    list_lead: 'Entire homes with a kitchen, in the city centre. Every apartment is looked after in person.',
    photos: 'photos', switch: 'Italiano', more: 'More apartments nearby',
    rights: 'Turin', piemonte: 'EasyGuest operates exclusively in Piedmont.',
  },
} as const;

export const CONTACT = { email: 'cristina@easyguest.it', phone: '+39 348 262 9088' };
