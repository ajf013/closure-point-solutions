import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const SITEMAP_ROUTES = [
  { path: '/', changefreq: 'monthly', priority: '1.0' },
  { path: '/supply-chain-recruitment', changefreq: 'monthly', priority: '0.9' },
  { path: '/ecommerce-recruitment', changefreq: 'monthly', priority: '0.9' },
  { path: '/real-estate-recruitment', changefreq: 'monthly', priority: '0.9' },
  { path: '/bfsi-recruitment', changefreq: 'monthly', priority: '0.9' },
  { path: '/tier-2-hiring-india', changefreq: 'monthly', priority: '0.9' },
  { path: '/privacy-policy', changefreq: 'yearly', priority: '0.5' },
  { path: '/terms-of-service', changefreq: 'yearly', priority: '0.5' },
  { path: '/cookie-policy', changefreq: 'yearly', priority: '0.5' },
  { path: '/disclaimer', changefreq: 'yearly', priority: '0.5' },
];

function sitemapGeneratorPlugin() {
  return {
    name: 'cps-sitemap-generator',
    buildStart() {
      const today = new Date().toISOString().slice(0, 10);
      const urls = SITEMAP_ROUTES.map(
        (r) => `  <url>
    <loc>https://closurepointsolutions.com${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
      ).join('\n');

      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
      fs.writeFileSync(path.resolve(__dirname, 'public/sitemap.xml'), xml, 'utf8');
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    sitemapGeneratorPlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'favicon.ico',
        'favicon.svg',
        'apple-touch-icon.png',
        'og-image.png',
        'logo-mark.webp',
        'llms.txt',
        'robots.txt',
        'sitemap.xml',
      ],
      manifest: {
        name: 'Closure Point Solutions',
        short_name: 'ClosurePoint',
        description:
          'Specialist recruitment, contract staffing, and RPO services for Supply Chain, E-Commerce, Real Estate, and BFSI.',
        theme_color: '#1b2e0b',
        background_color: '#f1f8e9',
        display: 'standalone',
        start_url: '/',
        icons: [
          {
            src: '/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: '/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
    }),
  ],
})
