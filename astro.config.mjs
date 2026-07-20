// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import cloudflare from "@astrojs/cloudflare";

// Site estático — deploy direto no Cloudflare Pages (pasta `dist`).
// Ajuste `site` para o domínio final antes do build de produção
// (usado para canonical URLs e Open Graph).
export default defineConfig({
  site: 'https://thaliamirelly.adv.br',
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

  adapter: cloudflare()
});