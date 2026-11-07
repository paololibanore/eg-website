// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.easyguest.it',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'it',
    locales: ['it', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  image: {
    // le foto originali stanno in src/assets/apartments: Astro genera da sole le versioni ridimensionate (webp)
    responsiveStyles: true,
  },
});
