export const siteOrigin = import.meta.env?.VITE_SITE_ORIGIN ?? 'https://nporto.com';
export const routeManifest = [
  { path: '/', title: 'Nick Portokallidis | nporto.com', description: 'Get to know Nick Portokallidis through the software he has built, the teams he has led, and his published research.', kind: 'home' },
  { path: '/work', title: 'Selected work | nporto.com', description: 'Technical leadership, healthcare knowledge systems, and software delivery across industries. Explore the contributions of Nick Portokallidis.', kind: 'work' },
  { path: '/work/sylva', title: 'SYLVA AG: technical leadership | nporto.com', description: 'Architecture, technical guidance, code review, and hands-on development for an integrated educational platform at SYLVA AG, 2017-2024.', kind: 'case', slug: 'sylva' },
  { path: '/work/carre', title: 'CARRE: structuring healthcare knowledge | nporto.com', description: 'Risk data entry, an educational resources ontology, and educational-data aggregation in the CARRE research project, 2014-2016.', kind: 'case', slug: 'carre' },
  { path: '/work/thrombus-plus', title: 'ThrombUS+: wearable systems research | nporto.com', description: 'Research participation spanning wearable sensor networks, risk estimation, and systems integration. Recorded start: 2024.', kind: 'case', slug: 'thrombus-plus' },
  { path: '/about', title: 'About | nporto.com', description: 'An engineering practice shaped by mathematics, healthcare informatics, and building software across domains. Education and selected publications.', kind: 'about' },
  { path: '/privacy', title: 'Privacy | nporto.com', description: 'How this portfolio handles visits, external links, and email contact.', kind: 'privacy' },
] as const;
export const retiredLabPaths = ['/lab', '/demos', '/lab/ask-about-my-work'] as const;
export const notFoundMeta = { title: 'Page not found | nporto.com', description: 'This page could not be found. Explore selected work or return to the portfolio homepage.' };

export function publishedRoute(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/';
  return routeManifest.find(route => route.path === path);
}
