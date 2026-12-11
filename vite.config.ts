import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    react(),
    {
      name: 'portfolio-guide',
      configureServer(server) {
        server.middlewares.use('/llms.txt', async (_request, response, next) => {
          try {
            const { portfolioGuide } = await server.ssrLoadModule('/src/discovery.ts') as typeof import('./src/discovery');
            response.setHeader('Content-Type', 'text/plain; charset=utf-8');
            response.end(portfolioGuide());
          } catch (error) { next(error); }
        });
      },
    },
  ],
  publicDir: isSsrBuild ? false : 'public',
  define: { 'import.meta.env.VITE_SITE_ORIGIN': JSON.stringify(process.env.SITE_ORIGIN ?? 'https://nporto.com') },
  server: {
    fs: { deny: ['**/.git/**', '**/archive/**', '**/.env*', '**/.build/**'] },
    watch: { ignored: ['**/.build/**', '**/playwright-report/**', '**/test-results/**', '**/docs/evidence/**'] },
  },
  build: {
    manifest: !isSsrBuild,
    sourcemap: false,
    target: 'es2022',
    cssCodeSplit: true,
  },
}));
