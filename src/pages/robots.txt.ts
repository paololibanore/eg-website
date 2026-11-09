import type { APIRoute } from 'astro';
import { LIVE } from '../lib/site';

export const GET: APIRoute = () =>
  new Response(LIVE ? 'User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /prenota/\nDisallow: /en/book/\n' : 'User-agent: *\nDisallow: /\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
