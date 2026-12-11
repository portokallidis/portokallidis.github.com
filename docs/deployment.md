# Deployment

Use the commands in the [README](../README.md) to verify and build the site. Set `SITE_ORIGIN` to the canonical production origin when overriding https://nporto.com. The build copies the custom domain file and writes static HTML for each published route and a separate 404 page.

The GitHub Pages workflow builds on pushes to the configured default branches. Old lab bookmarks have small static redirect documents for GitHub Pages. The same addresses have HTTP redirects in `public/_redirects` for the Cloudflare runtime.

Run `npm run preview:cloudflare` after building to exercise production headers, redirects, and missing pages locally at http://127.0.0.1:8787.

## 2025 archive

The `portfolio-2025` tag preserves the GitHub Pages release that preceded the redesign, commit `64bc999`. Its eight pages, including the original AI lab, are served at [2025.nporto.com](https://2025.nporto.com/).

To rebuild it, check out the tag in a separate directory, run `npm ci`, set that checkout’s `CNAME` file to `2025.nporto.com`, and run `SITE_ORIGIN=https://2025.nporto.com npm run build`. From `deploy/archive-2025` in the current checkout, run `cf deploy /absolute/path/to/the/archive/dist`. This deploys the frozen site to its dedicated Cloudflare Worker. Pushes to `master` publish the main portfolio through GitHub Pages.
