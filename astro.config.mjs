// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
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
