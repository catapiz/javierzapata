// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Sitio 100 % estático: `npm run build` genera /dist, listo para Cloudflare Pages.
export default defineConfig({
  site: 'https://javierzapatacuartas.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
