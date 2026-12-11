# nporto.com

Nick Portokallidis’s portfolio introduces his work in software engineering and applied AI. SYLVA AG and ThrombUS+ open the selected work. The project index, case studies, publications, education, and contact links are available as prerendered HTML.

## Development

Use Node.js 22.20 or newer. Install dependencies with `npm ci`, then run `npm run dev`.

## Production checks

```sh
npm run check
npm test
npm run build
npx tsx tests/e2e/build-artifact-check.ts
npx tsx tests/e2e/reproducible-build.ts
npx playwright install chromium firefox webkit
npm run test:e2e
```

The build produces the static site in `dist/`. The GitHub Pages workflow builds from source. `npm run preview:cloudflare` serves the production output locally with the configured redirects, headers, and 404 handling.

## Content and design

Project records, education, publications and case-study Markdown live in `src/content/`. The portrait lives in `public/art/`. The selected-work logos in `public/brand/` come from the headers of the official [SYLVA](https://www.sylva.ac/) and [ThrombUS+](https://thrombus.eu/) sites.

The site serves IBM Plex Mono from `public/fonts/`. Typography and controls live in `src/styles.css`. Impeccable uses [PRODUCT.md](PRODUCT.md) and [DESIGN.md](DESIGN.md) for the audience and visual direction.

The evidence records and historical verification reports in `docs/` describe the earlier site at commit `64bc999`.
