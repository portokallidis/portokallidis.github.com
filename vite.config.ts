import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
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
