/**
 * Configurazione del pannello online (Sveltia CMS su Netlify).
 * È la stessa di public/admin/config.yml, con un solo cambio: invece di scrivere sui file
 * del computer (backend "proxy", per npm run cms) salva direttamente sul repository GitHub.
 * Il login passa per GitHub tramite il servizio OAuth di Netlify (base_url predefinito api.netlify.com).
 */
import fs from 'node:fs';
import type { APIRoute } from 'astro';

const ONLINE = `backend:
  name: github
  repo: paololibanore/eg-website
  branch: main
  commit_messages:
    update: 'Scheda {{slug}}: aggiornamento dal pannello'
    create: 'Scheda {{slug}}: nuovo appartamento dal pannello'
    delete: 'Scheda {{slug}}: eliminata dal pannello'
    uploadMedia: 'Foto {{path}}'
    deleteMedia: 'Foto {{path}} eliminata'
`;

export const GET: APIRoute = () => {
  const local = fs.readFileSync('public/admin/config.yml', 'utf8');
  const out = local.replace(/^backend:\n(?:[ \t]+.*\n)+/m, ONLINE);
  if (out === local) throw new Error('config-online: blocco "backend:" non trovato in public/admin/config.yml');
  return new Response(out, { headers: { 'Content-Type': 'text/yaml; charset=utf-8' } });
};
