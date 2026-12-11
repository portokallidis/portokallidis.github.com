import { lazy, Suspense, useEffect, useRef } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router';
import { Brand } from './components/Shared';
import { PixelIcon } from './components/Desktop';
import { contact } from './content';
import { notFoundMeta, publishedRoute, retiredLabPaths, routeManifest, siteOrigin } from './route-manifest';

const Home = lazy(() => import('./routes/Home'));
const Work = lazy(() => import('./routes/Work'));
const CaseStudy = lazy(() => import('./routes/CaseStudy'));
const About = lazy(() => import('./routes/About'));
const Privacy = lazy(() => import('./routes/Privacy'));
const NotFound = lazy(() => import('./routes/NotFound'));

function NavigationEffects () {
  const location = useLocation();
  const type = useNavigationType();
  const previous = useRef(location.pathname);
  useEffect(() => {
    const published = publishedRoute(location.pathname);
    const meta = published ?? notFoundMeta;
    document.title = meta.title;
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) document.querySelector(selector)?.setAttribute('content', meta.description);
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) document.querySelector(selector)?.setAttribute('content', meta.title);
    const existingCanonical = document.querySelector('link[rel="canonical"]');
    const existingRobots = document.querySelector('meta[name="robots"]');
    if (published) {
      const canonical = existingCanonical ?? document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      canonical.setAttribute('href', siteOrigin + published.path);
      if (!existingCanonical) document.head.append(canonical);
      existingRobots?.remove();
    } else {
      existingCanonical?.remove();
      const robots = existingRobots ?? document.createElement('meta');
      robots.setAttribute('name', 'robots');
      robots.setAttribute('content', 'noindex');
      if (!existingRobots) document.head.append(robots);
    }
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', siteOrigin + (published?.path ?? location.pathname));
    if (location.hash) {
      let anchor = location.hash.slice(1);
      try { anchor = decodeURIComponent(anchor); } catch { /* A malformed fragment has no matching content. */ }
      requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView());
    } else if (previous.current !== location.pathname && type !== 'POP') {
      window.scrollTo(0, 0);
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }
    previous.current = location.pathname;
  }, [location, type]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const published = publishedRoute(pathname);
  const links = [{ path: '/work', label: 'Work', icon: 'folder' }, { path: '/about', label: 'About', icon: 'profile' }] as const;

  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="console-bar">
      <div className="site-header frame">
        <Brand />
        <nav aria-label="Main navigation">
          {links.map(({ path, label, icon }) => {
            const active = published && (published.path === path || published.path.startsWith(path + '/'));
            return <Link className="key" key={path} to={path} aria-current={active ? 'page' : undefined}><span className="key-cap"><PixelIcon name={icon} />{label}</span></Link>;
          })}
          <Link className="key" to="/#contact"><span className="key-cap"><PixelIcon name="mail" />Contact</span></Link>
        </nav>
      </div>
    </header>
    <main id="main-content" tabIndex={-1}>
      <Suspense fallback={<p className="frame loading" role="status">Loading page…</p>}>
        <NavigationEffects />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          {routeManifest.filter(route => route.kind === 'case').map(route =>
            <Route key={route.path} path={route.path} element={<CaseStudy slug={route.slug} />} />
          )}
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          {retiredLabPaths.map(path => <Route key={path} path={path} element={<Navigate to="/work" replace />} />)}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </main>
    <footer className="site-footer frame">
      <Brand />
      <nav aria-label="Footer navigation">
        <a className="key" href={contact.github}><span className="key-cap">GitHub</span></a>
        <a className="key" href="https://2018.nporto.com/"><span className="key-cap">Previous portfolio</span></a>
        <Link className="key" to="/privacy"><span className="key-cap">Privacy</span></Link>
      </nav>
    </footer>
  </>;
}
