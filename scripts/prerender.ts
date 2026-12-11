import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { notFoundMeta, retiredLabPaths, routeManifest } from '../src/route-manifest';

const origin = process.env.SITE_ORIGIN ?? 'https://nporto.com';
const url = new URL(origin);
if (url.protocol !== 'https:' || url.origin !== origin || /localhost|example\.|placeholder/.test(url.hostname)) throw new Error('SITE_ORIGIN must be a production HTTPS origin without a trailing slash.');
const { render, portfolioGuide } = await import(pathToFileURL(resolve('.build/server/entry-server.js')).href) as typeof import('../src/entry-server');
const template = await readFile('dist/index.html', 'utf8');
const escape = (value: string) => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!);
for (const route of [...routeManifest, { path: '/404', ...notFoundMeta }]) {
  const body = await render(route.path);
  const canonical = origin + (route.path === '/404' ? '/' : route.path);
  const metadata = `<meta name="description" content="${escape(route.description)}"><meta property="og:title" content="${escape(route.title)}"><meta property="og:description" content="${escape(route.description)}"><meta property="og:image" content="${origin}/art/nick-portrait.webp"><meta property="og:type" content="website"><meta property="og:url" content="${canonical}"><meta property="og:site_name" content="nporto.com"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="${escape(route.title)}"><meta name="twitter:description" content="${escape(route.description)}">${route.path === '/404' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}`;
  const html = template.replace(/<title>.*?<\/title>/, `<title>${escape(route.title)}</title>`).replace('</head>', `${metadata}</head>`).replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  const path = route.path === '/404' ? 'dist/404.html' : `dist${route.path}index.html`;
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, html);
}
// GitHub Pages serves static files and does not process Cloudflare's _redirects.
for (const path of retiredLabPaths) {
  const directory = 'dist' + path;
  await mkdir(directory, { recursive: true });
  await writeFile(directory + '/index.html', `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Project index | nporto.com</title><link rel="canonical" href="${origin}/work/"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=/work/"></head><body><main><p>The portfolio has moved. <a href="/work/">Browse the project index.</a></p></main></body></html>\n`);
}
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routeManifest.map(route => `<url><loc>${origin}${route.path}</loc></url>`).join('')}</urlset>\n`);
await writeFile('dist/robots.txt', `User-agent: *
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: GPTBot
Disallow: /

Sitemap: ${origin}/sitemap.xml
`);
await writeFile('dist/llms.txt', portfolioGuide(origin));
console.log(`Prerendered ${routeManifest.length} public routes and 404.html.`);
