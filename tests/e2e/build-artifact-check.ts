import assert from 'node:assert/strict';
import { spawnSync, type SpawnSyncReturns } from 'node:child_process';
import { mkdir, mkdtemp, rm, unlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { routeManifest } from '../../src/route-manifest';

const project = process.cwd();
const fixture = await mkdtemp(join(tmpdir(), 'portfolio-artifact-check-'));
function succeeded(result: SpawnSyncReturns<string>) {
  assert.equal(result.status, 0, result.stderr || result.error?.message || 'Fixture content build failed');
}

async function verifyDeploymentBoundary(): Promise<void> {
  const output = join(fixture, 'dist');
  const origin = process.env.SITE_ORIGIN ?? 'https://nporto.com';
  const safeHeaders = "/*\n  Content-Security-Policy: default-src 'self'; script-src 'self'; worker-src 'none'; connect-src 'self'\n";
  const manifest = { 'index.html': { file: 'assets/main-fixture.js', isEntry: true } };
  const write = async (path: string, body: string) => {
    await mkdir(dirname(join(output, path)), { recursive: true });
    await writeFile(join(output, path), body);
  };
  const verify = () => spawnSync(process.execPath, [join(project, 'node_modules/tsx/dist/cli.mjs'), join(project, 'scripts/verify-dist.ts')], {
    cwd: fixture, encoding: 'utf8', timeout: 30_000,
  });
  for (const route of routeManifest) {
    const path = route.path === '/' ? 'index.html' : `${route.path.slice(1)}/index.html`;
    await write(path, `<html><head><title>Verifier fixture ${route.path}</title><meta name="description" content="Synthetic verification fixture for ${route.path}"><link rel="canonical" href="${origin}${route.path}"></head><body><main><h1>Deployment fixture ${route.path}</h1><p>${'This synthetic page exercises build policy and does not represent published content. '.repeat(3)}</p></main></body></html>`);
  }
  await write('404.html', '<h1>Not found</h1>');
  await write('_headers', safeHeaders);
  await write('_redirects', '/legacy / 301\n');
  await write('sitemap.xml', `<urlset>${routeManifest.map(route => `<url><loc>${origin}${route.path}</loc></url>`).join('')}</urlset>`);
  await write('assets/main-fixture.js', 'console.log("Synthetic deployment fixture");\n');
  await write('.vite/manifest.json', JSON.stringify(manifest));
  succeeded(verify());

  const rejects: { path: string; body: string; error: string }[] = [
    { path: 'lab-artifacts/corpus.json', body: '{}', error: 'Retired lab artifacts must not deploy' },
    { path: 'models/model.wasm', body: 'Synthetic model asset', error: 'Portable model artifact must not deploy' },
    { path: 'assets/asset-manifest.json', body: '{}', error: 'Portable model artifact must not deploy' },
    { path: 'assets/webgpu.worker-test.js', body: 'void 0;', error: 'Portable model artifact must not deploy' },
    { path: 'assets/optional-runtime.js', body: 'new Worker("./hidden.js");', error: 'Portable model runtime must not deploy' },
    { path: 'assets/optional-runtime.js', body: 'const engine = "MLCEngine";', error: 'Portable model runtime must not deploy' },
    { path: 'assets/optional-runtime.js', body: 'const model = "/.build/model-assets/model.wasm";', error: 'Portable model runtime must not deploy' },
    { path: 'assets/optional-origin.js', body: 'const model = "https://huggingface.co/example/model";', error: 'Remote model origin must not deploy' },
    { path: 'assets/optional-origin.js', body: 'const model = "https://cas-bridge.xethub.hf.co/model";', error: 'Remote model origin must not deploy' },
    { path: 'assets/optional-heavy.js', body: ' '.repeat(512 * 1024 + 1), error: 'Deployed JavaScript chunk exceeds 512 KiB' },
  ];
  for (const item of rejects) {
    await write(item.path, item.body);
    const rejected = verify();
    assert.notEqual(rejected.status, 0, `Deployment verifier must reject ${item.path}`);
    assert(rejected.stderr.includes(item.error), `Wrong rejection for ${item.path}: ${rejected.stderr}`);
    await unlink(join(output, item.path));
  }

  await write('_headers', safeHeaders.replace("connect-src 'self'", "connect-src 'self' https://model.example"));
  const remotePolicy = verify();
  assert.notEqual(remotePolicy.status, 0, 'A remote connection origin must fail deployment policy');
  assert(remotePolicy.stderr.includes('Production connect-src must allow only same-origin requests'), remotePolicy.stderr);
  await write('_headers', safeHeaders);
  await write('.vite/manifest.json', JSON.stringify({ ...manifest, 'src/features/ask-work/webgpu.ts': { file: 'assets/main-fixture.js' } }));
  const retiredModule = verify();
  assert.notEqual(retiredModule.status, 0, 'A retired dynamic module must fail deployment policy');
  assert(retiredModule.stderr.includes('Portable model module must not deploy'), retiredModule.stderr);
  await write('.vite/manifest.json', JSON.stringify(manifest));
  succeeded(verify());
}

try {
  await verifyDeploymentBoundary();
  console.log('Verified the production artifact boundary.');
} finally {
  assert.equal(dirname(resolve(fixture)), resolve(tmpdir()), 'Cleanup must stay in the OS temporary directory');
  assert(basename(fixture).startsWith('portfolio-artifact-check-'), 'Unexpected fixture cleanup target');
  await rm(fixture, { recursive: true, force: true });
}
