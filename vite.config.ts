import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    target: 'es2020',
    assetsInlineLimit: 2048,
    // No inline module-preload shim: keeps the page CSP-compatible (script-src 'self').
    modulePreload: { polyfill: false },
  },
});
