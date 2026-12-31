import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.ayushdev.com.np',
  output: 'static',
  integrations: [sitemap()],
  redirects: {
    '/blogs.html': '/journal/',
  },
});
