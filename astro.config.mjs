// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Site estático — publicado pelo Cloudflare Workers Builds (wrangler.jsonc
// serve a pasta `dist`) a cada push na main. Se o domínio mudar, ajuste `site`
// (usado para canonical URLs e Open Graph).
export default defineConfig({
  site: 'https://thalia.devfrs.com',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
  devToolbar: {
    enabled: false,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
