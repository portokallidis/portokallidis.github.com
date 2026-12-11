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

The build also publishes `/llms.txt` from the portfolio records. Browsers with WebMCP can use the read-only `read_portfolio` tool to retrieve the same profile, projects, or publications.

## Content and design

Project records, education, publications and case-study Markdown live in `src/content/`. The portrait lives in `public/art/`. The project index serves the following artwork from `public/brand/`.

| Project | Artwork source |
| --- | --- |
| SYLVA AG | [SYLVA’s site header](https://www.sylva.ac/) |
| ThrombUS+ | [ThrombUS+ site header](https://thrombus.eu/) |
| CARRE | [Project logo on the opening slide of the research team’s MEDICON presentation](https://www.drosatos.eu/publications/pdf/2016-medicon-kaldoudi-eCP-Ontology-presentation.pdf#page=1) |
| Culcha GmbH | [Culcha’s official wordmark](https://cdn.prod.website-files.com/624307f7fe16cc0600c456f5/629388e224323877b03ce1a9_logo-black.svg) |
| Bliss by E.ON | [Publisher’s Bliss Energy app icon on Apple’s CDN](https://is4-ssl.mzstatic.com/image/thumb/Purple123/v4/32/77/2d/32772d91-c384-4dc4-9a34-b3f9c58191a0/source/256x256bb.png) |
| Travojo.net | [Product mark from Travojo’s archived site](https://web.archive.org/web/20190223145233id_/https://www.travojo.net/images/logo.svg) |
| Pagenews.gr | [Publisher’s P emblem](https://www.pagenews.gr/wp-content/themes/pagenews_vw/common/imgs/justp.png) |
| Naroclips | [Wordmark from the archived NaroClips site](https://web.archive.org/web/20180603071930id_/http://naroclips.com/templates/el/images/logo.png) |

The site serves IBM Plex Mono from `public/fonts/`. Typography and controls live in `src/styles.css`. Impeccable uses [PRODUCT.md](PRODUCT.md) and [DESIGN.md](DESIGN.md) for the audience and visual direction.

The evidence records and historical verification reports in `docs/` describe the earlier site at commit `64bc999`.
