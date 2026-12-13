import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://germaniptv.cloud',
  output: 'static',
  trailingSlash: 'always',
  adapter: cloudflare({
    imageService: 'compile'
  }),
  integrations: [
    sitemap({
      filter: (page) => {
        const excluded = [
          '/404',
          '/admin',
          '/iptv-germany',
          '/landing-v2',
          '/landing-v3',
          '/locations/',
          '/privacy/',
          '/terms/',
          '/refund/',
          '/dmca/',
          '/disclaimer/',
          '/impressum/',
          '/referral/',
          '/contact/'
        ];
        return !excluded.some((segment) => page.includes(segment));
      },
      serialize(item) {
        const url = item.url;
        if (url === 'https://germaniptv.cloud/') {
          item.priority = 1.0;
          item.changefreq = 'weekly';
        } else if (
          url.endsWith('/en/') ||
          url.endsWith('/tr/iptv-satin-al/') ||
          url.endsWith('/iptv-kaufen/') ||
          url.endsWith('/iptv-test/') ||
          url.endsWith('/iptv-premium-4k/') ||
          url.endsWith('/bester-iptv-anbieter/')
        ) {
          item.priority = 0.9;
          item.changefreq = 'weekly';
        } else {
          item.priority = 0.8;
          item.changefreq = 'monthly';
        }
        return item;
      }
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  },
  build: {
    inlineStylesheets: 'auto'
  }
});
