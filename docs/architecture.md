# Architecture

React and TypeScript render the public routes listed in `src/route-manifest.ts`. Vite produces client and server bundles. The server entry validates the project records and renders complete HTML for each page. The prerender script adds route metadata, the sitemap, robots.txt, and static redirects for retired bookmarks.

The browser hydrates the same routes. The project index stores the selected field in the query string so its filters support bookmarks and back navigation. Project details use native disclosure elements. The rolling text uses CSS and a native checkbox, including before hydration. Reduced-motion mode lays out each topic once in a static strip.

Only `dist/` is served in production. Fonts and illustrations are local assets. The development evidence under `docs/evidence/` belongs to the previous site.
