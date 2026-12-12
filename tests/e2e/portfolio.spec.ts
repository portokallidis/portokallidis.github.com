import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { portfolioTagline, routeManifest } from '../../src/route-manifest';

const routes = routeManifest.map(route => route.path);

test('the public portfolio allows all crawlers and lists direct canonical URLs', async ({ request }) => {
  const robots = await request.get('/robots.txt', { maxRedirects: 0 });
  expect(robots.status()).toBe(200);
  const policy = await robots.text();
  expect(policy).not.toMatch(/^Disallow:[ \t]*\S/im);
  expect(policy.trim().split(/\n\s*\n/)).toEqual(expect.arrayContaining([
    'User-agent: *\nAllow: /',
    'User-agent: OAI-SearchBot\nAllow: /',
    'User-agent: ChatGPT-User\nAllow: /',
    'User-agent: GPTBot\nAllow: /',
    'Sitemap: https://nporto.com/sitemap.xml',
  ]));
  const sitemap = await request.get('/sitemap.xml', { maxRedirects: 0 });
  expect(sitemap.status()).toBe(200);
  const addresses = Array.from((await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g), match => new URL(match[1]));
  expect(addresses.map(url => url.pathname)).toEqual(routes);
  for (const address of addresses) {
    expect(address.origin).toBe('https://nporto.com');
    expect(address.pathname).toMatch(/\/$/);
    const response = await request.get(address.pathname, { maxRedirects: 0 });
    expect(response.status(), address.href).toBe(200);
    expect(response.headers()['x-robots-tag'] ?? '').not.toMatch(/noindex|none/i);
    expect(await response.text()).toContain('<link rel="canonical" href="' + address.href + '">');
  }
});

test('every route serves unique complete HTML before JavaScript', async ({ browser, request }) => {
  const titles = new Set<string>();
  const favicon = await request.get('/favicon.ico');
  expect(favicon.status()).toBe(200);
  expect(favicon.headers()['content-type']).toMatch(/^image\//);
  expect((await favicon.body()).byteLength).toBeGreaterThan(0);
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    for (const route of routes) {
      expect((await request.get(route)).status(), route).toBe(200);
      await page.goto(`http://127.0.0.1:8787${route}`);
      await expect(page.locator('main')).toBeVisible();
      await expect(page.locator('h1')).toHaveCount(1);
      const content = await page.locator('main').innerText();
      expect(content.length, route).toBeGreaterThan(150);
      expect(content, route).not.toMatch(/\bNikolaos\b|\bN\.\s+Portokallidis\b|portokallidis@gmail\.com/);
      if (route === '/') {
        await expect(page.locator('h1')).toHaveText('Hi, I’m Nick Portokallidis.');
        await expect(page.getByText('I write software and research papers.', { exact: true })).toBeVisible();
        await expect(page.locator('.cover-intro')).toHaveText(portfolioTagline);
        await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', portfolioTagline);
      }
      if (route === '/about/') {
        await expect(page.getByRole('heading', { level: 1, name: 'About Me', exact: true })).toBeVisible();
        const profile = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());
        expect(profile.mainEntity.name).toBe('Nick Portokallidis');
        expect(profile.mainEntity.description).toBe(portfolioTagline);
      }
      if (route === '/work/') {
        await expect(page.getByRole('heading', { level: 1, name: 'Selected work' })).toHaveClass('visually-hidden');
        await expect(page.getByRole('combobox', { name: 'Filter by field' })).toBeVisible();
      }
      if (route === '/work/carre/' || route === '/work/thrombus-plus/') {
        await expect(page.locator('.case-facts dd').first()).toHaveText('Research Software Engineer');
      }
      const title = await page.title();
      expect(title, route).toContain('nporto.com');
      expect(title, route).not.toContain('Nikolaos');
      for (const landmark of [page.getByRole('banner'), page.getByRole('contentinfo')]) {
        await expect(landmark.getByRole('link', { name: 'nporto.com, home', exact: true })).toBeVisible();
        await expect(landmark.getByRole('link', { name: 'nporto.com, home', exact: true }).locator('img')).toBeVisible();
        await expect(landmark).not.toContainText('nporto.com');
      }
      expect(await page.getByRole('banner').locator('img').evaluate(element => (element as HTMLImageElement).naturalWidth)).toBe(200);
      await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute('content', 'nporto.com');
      const footer = page.getByRole('contentinfo');
      await expect(footer.getByRole('link', { name: /2025 archive/i })).toHaveAttribute('href', 'https://2025.nporto.com/');
      await expect(footer.locator('.copyright')).toHaveText(`© ${new Date().getFullYear()} Nick Portokallidis`);
      expect(titles.has(title), `${route} has a unique title`).toBe(false);
      titles.add(title);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://nporto.com${route}`);
    }
  } finally { await context.close(); }
});

test('host returns real 404s, removes public recordings, and redirects legacy routes directly', async ({ request }) => {
  for (const route of ['/does-not-exist', '/work/unknown-project', '/archive/legacy-site/index.html', '/cv/Portokallidis-CV-2025.docx.pdf',
    '/lab-artifacts/runs/portfolio-a07ddb48448f-78b077d527063018-case-01.json', '/lab-artifacts/manifest.json', '/lab-artifacts/corpus.json', '/recorder.html',
    '/lab-artifacts/evaluation-results.json', '/lab-artifacts/evaluation-summary.json', '/lab-artifacts/evaluation-cases.json', '/lab-artifacts/retrieval-evaluation.json']) {
    expect((await request.get(route)).status(), route).toBe(404);
  }
  const redirects: Record<string, string> = {
    '/projects': '/work/', '/demos': '/work/', '/demos/': '/work/', '/lab': '/work/', '/lab/': '/work/', '/lab/ask-about-my-work': '/work/',
    '/cv': '/about/', '/cv/index.html': '/about/', '/cv/short_cv.html': '/about/', '/academic': '/about/', '/techstack': '/about/',
    '/work': '/work/', '/work/carre': '/work/carre/',
  };
  for (const [from, to] of Object.entries(redirects)) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect([301, 302, 307, 308], from).toContain(response.status());
    expect(new URL(response.headers().location, 'https://nporto.com').pathname, from).toBe(to);
    expect((await request.get(from)).status(), from).toBe(200);
  }
});

test('a cached footer updates to the visitor’s current year after hydration', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  const year = new Date().getFullYear() + 1;
  await page.clock.setFixedTime(new Date(year, 0, 2));
  await page.goto('/');
  await expect(page.locator('.copyright time')).toHaveText(String(year));
  expect(errors).toEqual([]);
});

test('navigation hydrates cleanly and restores history', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/');
  const navigation = page.getByRole('navigation', { name: 'Main navigation' });
  await expect(navigation.getByRole('link')).toHaveCount(3);
  await navigation.getByRole('link', { name: 'Work', exact: true }).click();
  await expect(page).toHaveURL(/\/work\/$/);
  await expect(page.locator('main')).toBeFocused();
  await page.locator('main').getByRole('link', { name: /CARRE|healthcare knowledge/i }).first().click();
  await expect(page).toHaveURL(/\/work\/carre\/$/);
  await expect(page.getByRole('navigation', { name: 'Case study sections' })).toBeVisible();
  // Let the static page's route module hydrate before testing back/forward navigation.
  await page.reload({ waitUntil: 'networkidle' });
  await expect(page.locator('h1')).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/\/work\/$/);
  await page.goForward();
  await expect(page).toHaveURL(/\/work\/carre\/$/);
  expect(errors).toEqual([]);
});

test('About lists the three verified 2026 papers first with DOI links', async ({ page }) => {
  await page.goto('/about');
  const publications = page.locator('#publications li');
  await expect(publications).toHaveCount(9);
  const expected = [
    { title: 'A Dataset for Benchmarking Machine Learning Models for Autonomous Deep Vein Thrombosis Detection Based on Compression Ultrasound Videos', doi: 'https://doi.org/10.5220/0014741500004070', venue: 'Volume 4: HEALTHINF, pp. 853-862' },
    { title: 'A Comprehensive Infrastructure and Methodology for Multi-Modal Data Acquisition to Empower AI-Based Rehabilitation', doi: 'https://doi.org/10.5220/0014351200004070', venue: 'Volume 3: HEALTHINF, pp. 269-278' },
    { title: 'ThrombUS+ Project: Toward Wearable Continuous Point-of-Care Monitoring for Deep Vein Thrombosis of the Lower Limb', doi: 'https://doi.org/10.34133/csbj.0082', venue: '35(2), Article 0082' },
  ];
  for (const [index, publication] of expected.entries()) {
    const item = publications.nth(index);
    await expect(item).toContainText('2026');
    await expect(item).toContainText('Nick Portokallidis');
    await expect(item).toContainText(publication.venue);
    await expect(item.getByRole('link', { name: publication.title, exact: true })).toHaveAttribute('href', publication.doi);
  }
  expect(await publications.locator('.metadata').allTextContents()).toEqual(['2026', '2026', '2026', '2016', '2016', '2016', '2016', '2015', '2015']);
});

test('nested 404 hydrates coherently and restores metadata when navigating to work', async ({ page }) => {
  const errors: string[] = [];
  const missingPath = '/work/unknown-project';
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() !== 'error') return;
    const expected404 = message.text().includes('404') && message.location().url.endsWith(missingPath);
    if (!expected404) errors.push(message.text());
  });
  expect((await page.goto(missingPath))?.status()).toBe(404);
  await page.waitForLoadState('networkidle');
  const navigation = page.getByRole('navigation').first();
  await expect(navigation.locator('[aria-current="page"], .active')).toHaveCount(0);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  await navigation.getByRole('link', { name: 'Work', exact: true }).click();
  await expect(page).toHaveURL(/\/work\/$/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://nporto.com/work/');
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  await expect(navigation.getByRole('link', { name: 'Work', exact: true })).toHaveAttribute('aria-current', 'page');
  expect(errors).toEqual([]);
});

test('work filter uses validated URL state', async ({ page }) => {
  await page.goto('/work?domain=Healthcare');
  const domain = page.getByRole('combobox', { name: /field/i });
  await expect(domain).toHaveValue('Healthcare');
  await expect(page.getByRole('heading', { name: /CARRE|healthcare knowledge/i }).first()).toBeVisible();
  await domain.selectOption('All');
  await expect(page).not.toHaveURL(/domain=Healthcare/);
  await page.goto('/work?domain=unexpected-value');
  await expect(domain).toHaveValue('All');
});

test('keyboard skip and Email me link work without a clipboard control', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: /skip to/i })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  const email = page.locator('#contact').getByRole('link', { name: 'Email me', exact: true });
  await email.focus();
  await expect(email).toBeFocused();
  await expect(email).toHaveAttribute('href', 'mailto:portokallidis@gmail.com');
  await expect(page.getByRole('button', { name: /copy email/i })).toHaveCount(0);
});

test('production static headers protect documents', async ({ request }) => {
  const headers = (await request.get('/work/carre')).headers();
  expect(headers['content-security-policy']).toContain("default-src 'self'");
  expect(headers['content-security-policy']).toContain("frame-ancestors 'none'");
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['referrer-policy']).toBeTruthy();
});

test('published pages pass the automated WCAG AA accessibility audit', async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    expect(result.violations, route).toEqual([]);
  }
});

test('one self-hosted IBM Plex Mono family sets text and controls on every page', async ({ page }) => {
  for (const route of [...routes, '/missing']) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const families = await page.locator('header *, main *, footer *').evaluateAll(elements => {
      const withText = elements.filter(el => el.tagName === 'SELECT' || [...el.childNodes].some(
        node => node.nodeType === Node.TEXT_NODE && node.textContent?.trim()
      ));
      return [...new Set(withText.map(el => getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '')))];
    });
    expect(families, route).toEqual(['IBM Plex Mono']);
    const regular = await page.evaluate(async () => {
      const [face] = await document.fonts.load('400 16px "IBM Plex Mono"');
      return face?.status;
    });
    expect(regular, route).toBe('loaded');
  }
});

test('project logos stay with their records when filtering and opening details', async ({ page }) => {
  await page.goto('/work');
  const marks = {
    sylva: 'sylva.png',
    'thrombus-plus': 'thrombus-plus.png',
    carre: 'carre.png',
    culcha: 'culcha.svg',
    bliss: 'bliss.png',
    travojo: 'travojo.svg',
    pagenews: 'pagenews.png',
    naroclips: 'naroclips.png',
  };
  await expect(page.locator('.project-index img')).toHaveCount(Object.keys(marks).length);
  for (const [slug, filename] of Object.entries(marks)) {
    const logo = page.locator('#' + slug).locator('img');
    await expect(logo).toHaveAttribute('src', '/brand/' + filename);
    await logo.scrollIntoViewIfNeeded();
    await logo.evaluate((image: HTMLImageElement) => image.decode());
  }
  await page.getByRole('combobox').selectOption('Media');
  await expect(page.locator('.project-index img')).toHaveCount(2);
  const summary = page.locator('#naroclips summary');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#naroclips .project-detail-copy')).toBeVisible();
  await expect(summary.locator('img')).toHaveAttribute('src', '/brand/naroclips.png');
  await expect(page.locator('#pagenews img')).toHaveAttribute('src', '/brand/pagenews.png');
});

test('the cover leads to SYLVA and ThrombUS+ and the experience indicators open their records', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'See my work' }).click();
  const work = page.getByRole('region', { name: /Selected work/i });
  await expect(work).toBeInViewport();
  const stories = work.locator('article a');
  await expect(stories).toHaveCount(2);
  await expect(stories.nth(0)).toHaveAttribute('href', '/work/sylva/');
  await expect(stories.nth(1)).toHaveAttribute('href', '/work/thrombus-plus/');
  for (const [index, brand] of ['sylva', 'thrombus-plus'].entries()) {
    const logo = stories.nth(index).locator('img');
    await expect(logo).toHaveAttribute('src', '/brand/' + brand + '.png');
    await logo.evaluate((image: HTMLImageElement) => image.decode());
  }
  await stories.nth(1).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('ThrombUS+.');
  await page.getByRole('banner').getByRole('link', { name: 'nporto.com, home' }).click();
  await page.getByRole('link', { name: /published AI research/i }).click();
  await expect(page).toHaveURL(/\/about\/#publications$/);
  await expect(page.locator('#publications h2')).toBeInViewport();
});

test('only the portrait arms the horizontal gaze on each page', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.clock.install();
  const photo = page.getByAltText('Ink portrait of Nick Portokallidis');
  const eyes = page.locator('.portrait-eyes');
  const pixels = () => eyes.evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL());
  const logo = page.getByRole('banner').getByRole('link', { name: 'nporto.com, home' });

  await photo.dispatchEvent('pointerenter', { pointerType: 'touch' });
  await logo.hover();
  await page.mouse.move(8, 15);
  await page.clock.runFor(200);
  await expect(eyes).toBeHidden();

  await photo.hover();
  await page.mouse.move(8, 30);
  await page.clock.runFor(1000);
  await expect(eyes).toBeVisible();
  const left = await pixels();
  await page.mouse.move(8, 650);
  await page.clock.runFor(1000);
  expect(await pixels()).toBe(left);
  await page.mouse.move(1200, 650);
  await page.clock.runFor(1000);
  expect(await pixels()).not.toBe(left);

  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'About' }).click();
  await logo.hover();
  await page.clock.runFor(200);
  await expect(eyes).toBeHidden();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await photo.hover();
  await page.mouse.move(8, 30);
  await page.clock.runFor(200);
  await expect(eyes).toBeHidden();
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await photo.hover();
  await page.mouse.move(8, 30);
  await page.clock.runFor(200);
  await expect(eyes).toBeVisible();
});

test('areas of practice roll automatically without a scrollbar and wrap under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/', { waitUntil: 'networkidle' });
  const strip = page.getByRole('region', { name: 'Areas of practice' });
  await expect(strip.getByRole('listitem')).toHaveCount(12);
  const track = strip.locator('.ticker-track');
  const offset = () => track.evaluate(el => new DOMMatrixReadOnly(getComputedStyle(el).transform).m41);
  const first = await offset();
  await expect.poll(offset).toBeLessThan(first - 2);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  await expect(strip).toHaveCSS('overflow-x', 'clip');
  await expect(strip.locator('button, input')).toHaveCount(0);
  const widths = await track.evaluate(el => Array.from(el.children, group => getComputedStyle(group).width));
  expect(widths).toHaveLength(2);
  expect(widths[0]).toBe(widths[1]);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(track).toHaveCSS('animation-name', 'none');
  await expect(strip.getByRole('list')).toHaveCSS('flex-wrap', 'wrap');
  expect(await strip.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
});

test('navigation and wide-screen bio headings stay visible without covering anchors', async ({ page }) => {
  const banner = page.getByRole('banner');
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/about#publications', { waitUntil: 'networkidle' });
    const section = page.locator('#publications');
    const heading = section.getByRole('heading', { level: 2 });
    const headerHeight = await banner.evaluate(el => el.getBoundingClientRect().height);
    await expect.poll(() => section.evaluate(el => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(headerHeight);
    await page.evaluate(() => window.scrollBy(0, 320));
    await expect.poll(() => banner.evaluate(el => el.getBoundingClientRect().top)).toBe(0);
    const top = () => heading.evaluate(el => el.getBoundingClientRect().top);
    if (width > 690) {
      await expect.poll(top).toBeGreaterThanOrEqual(headerHeight);
      await expect.poll(top).toBeLessThan(headerHeight + 40);
    } else await expect.poll(top).toBeLessThan(0);
  }
});

test('the ticker reaches both screen edges and the compact header reveals its divider from the centre', async ({ page }) => {
  const header = page.getByRole('banner');
  const ticker = page.getByRole('region', { name: 'Areas of practice' });
  const dividerScale = () => header.evaluate(el => new DOMMatrixReadOnly(getComputedStyle(el, '::after').transform).a);
  const duration = () => header.evaluate(el => getComputedStyle(el, '::after').transitionDuration);
  for (const width of [390, 3840]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/', { waitUntil: 'networkidle' });
    const viewport = await page.evaluate(() => document.documentElement.clientWidth);
    const bounds = await ticker.boundingBox();
    expect(bounds?.x).toBe(0);
    expect(bounds?.width).toBe(viewport);
    const groupWidth = await ticker.locator('.type-strip').first().evaluate((el: HTMLUListElement) => el.offsetWidth);
    expect(groupWidth).toBeGreaterThanOrEqual(viewport);
    const size = await header.boundingBox();
    expect(size!.height).toBeLessThanOrEqual(width === 390 ? 48 : 58);
    expect(await header.evaluate(el => parseFloat(getComputedStyle(el, '::after').transformOrigin))).toBeCloseTo(viewport / 2, 1);
    await expect(header).toHaveCSS('box-shadow', 'none');
    await expect.poll(dividerScale).toBe(0);
    await page.evaluate(() => window.scrollTo(0, 3));
    await expect.poll(dividerScale).toBe(1);
    expect(await duration()).toBe('0.9s');
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect.poll(dividerScale).toBe(0);
    expect(await duration()).toBe('0.23s');
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(await duration()).toBe('0s');
  await page.evaluate(() => window.scrollTo(0, 12));
  await expect.poll(dividerScale).toBe(1);
});

test('the plain-text guide links to the public work and research without JavaScript', async ({ request }) => {
  const response = await request.get('/llms.txt');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('text/plain');
  const guide = await response.text();
  expect(guide).toContain(portfolioTagline);
  expect(guide).toContain('[ThrombUS+](https://nporto.com/work/thrombus-plus/): Research Software Engineer, 2024-2027');
  expect(guide).toContain('[CARRE](https://nporto.com/work/carre/): Research Software Engineer, 2014-2016');
  expect(guide).toContain('https://doi.org/10.5220/0014741500004070');
  expect(guide).not.toMatch(/sourceReference|CV 2025, page|Owner implementation request/);
});

for (const width of [320, 375, 680, 768, 1024, 1440]) {
  test(`the portfolio fits a ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('h1')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth), route).toBeLessThanOrEqual(width);
    }
  });
}

test('the raised work key travels diagonally on press and returns on release', async ({ page }) => {
  await page.goto('/');
  const key = page.getByRole('link', { name: 'See my work' });
  const face = key.locator('.key-cap');
  await key.hover();
  const anchor = await key.boundingBox();
  const top = await face.evaluate(el => el.getBoundingClientRect().top);
  const left = await face.evaluate(el => el.getBoundingClientRect().left);
  await page.mouse.down();
  await expect.poll(() => face.evaluate(el => el.getBoundingClientRect().top)).toBeGreaterThan(top + 3);
  await expect.poll(() => face.evaluate(el => el.getBoundingClientRect().left)).toBeGreaterThan(left + 3);
  expect(await key.boundingBox()).toEqual(anchor);
  await page.mouse.move(1, 1);
  await page.mouse.up();
  await expect.poll(() => face.evaluate(el => el.getBoundingClientRect().top)).toBeLessThan(top + 3);
});

test('the business portfolio uses a plain background and a solid shadow outside each outlined face', async ({ page }) => {
  await page.goto('/');
  for (const brand of await page.locator('.brand').all()) expect((await brand.innerText()).trim()).toBe('');
  await expect(page.locator('html')).toHaveCSS('background-color', 'rgb(252, 251, 248)');
  for (const surface of await page.locator('html, body, main, .cover').all()) {
    await expect(surface).toHaveCSS('background-image', 'none');
  }
  await expect(page.locator('.desktop-scene, .titlebar, .desk-shortcut')).toHaveCount(0);
  for (const label of ['See my work', 'Email me']) {
    const face = page.getByRole('link', { name: label, exact: true }).locator('.key-cap');
    await expect(face).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(face).toHaveCSS('border-top-style', 'solid');
    const walls = await face.evaluate(el => ['::before', '::after'].map(pseudo => {
      const css = getComputedStyle(el, pseudo);
      return { fill: css.backgroundColor, opacity: css.opacity, angle: css.transform };
    }));
    for (const wall of walls) {
      expect(wall.fill).not.toBe('rgba(0, 0, 0, 0)');
      expect(wall.opacity).toBe('1');
      expect(wall.angle).not.toBe('none');
    }
  }
});

test('every edge of the projecting work key activates with a mouse or a tap', async ({ browser }) => {
  for (const touch of [false, true]) {
    const context = await browser.newContext({ viewport: { width: touch ? 390 : 1280, height: 844 }, hasTouch: touch });
    const page = await context.newPage();
    for (const spot of ['top left', 'top right', 'right wall', 'bottom wall', 'center']) {
      await page.goto('http://127.0.0.1:8787/');
      await page.evaluate(() => document.fonts.ready);
      const key = page.getByRole('link', { name: 'See my work' });
      const box = await key.boundingBox();
      if (!box) throw new Error('Work key has no hit area');
      const points: Record<string, [number, number]> = {
        'top left': [3, 3], 'top right': [box.width - 3, 3], 'right wall': [box.width + 3, box.height / 2],
        'bottom wall': [box.width / 2, box.height + 3], center: [box.width / 2, box.height / 2],
      };
      const [x, y] = points[spot];
      if (touch) await page.touchscreen.tap(box.x + x, box.y + y);
      else await page.mouse.click(box.x + x, box.y + y);
      await expect(page, `${touch ? 'Touch' : 'Mouse'} at ${spot}`).toHaveURL(/#selected-work$/, { timeout: 2000 });
    }
    await context.close();
  }
});
