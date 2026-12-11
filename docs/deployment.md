# Deployment

Use the commands in the [README](../README.md) to verify and build the site. Set `SITE_ORIGIN` to the canonical production origin when overriding https://nporto.com. The build copies the custom domain file and writes static HTML for each published route and a separate 404 page.

The GitHub Pages workflow builds on pushes to the configured default branches. Old lab bookmarks have small static redirect documents for GitHub Pages. The same addresses have HTTP redirects in `public/_redirects` for the Cloudflare runtime.

Run `npm run preview:cloudflare` after building to exercise production headers, redirects, and missing pages locally at http://127.0.0.1:8787.
