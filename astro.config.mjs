// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://dollflowers.ro',
  trailingSlash: 'always',
  integrations: [sitemap()],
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
