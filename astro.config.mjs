// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import optimizeImages from './integrations/optimize-images.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://dollflowers.ro',
  trailingSlash: 'always',
  integrations: [sitemap(), optimizeImages()],
  vite: {
    css: {
      lightningcss: {
        // CSS-ul preluat din tema Kadence contine hack-uri IE (*zoom)
        // pe care minificatorul le respinge fara errorRecovery.
        errorRecovery: true,
      },
    },
  },
});
