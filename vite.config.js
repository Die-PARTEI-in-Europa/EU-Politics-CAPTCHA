import { defineConfig } from 'vite';

export default defineConfig({
  root: 'client',
  base: '/captcha/',
  server: {
    port: 5173,
    open: true
  },
  build: {
    outDir: '../dist',
    emptyOutDir: true
  }
});
