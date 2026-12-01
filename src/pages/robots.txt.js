import site from '../content/site.js';

const base = (process.env.URL || site.url).replace(/\/$/, '');

export const GET = () =>
  new Response(`User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${base}/sitemap.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
