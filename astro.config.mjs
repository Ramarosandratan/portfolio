import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ramarosandratan.github.io',
  base: '/portfolio',
  trailingSlash: 'always',
  i18n: { defaultLocale: 'fr', locales: ['fr', 'en'], routing: { prefixDefaultLocale: false } },
  // Les pages du CV sont en noindex : elles ne figurent pas au plan du site.
  integrations: [sitemap({ filter: (page) => !/\/cv\//.test(page) })],
  vite: { plugins: [tailwindcss()] },
});
