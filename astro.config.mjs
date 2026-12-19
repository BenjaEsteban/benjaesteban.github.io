// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://benjaesteban.com',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
