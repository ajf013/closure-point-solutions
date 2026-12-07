import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrBundlePath = path.join(rootDir, 'dist-ssr', 'entry-server.js');

const ROUTES = [
  '/',
  '/supply-chain-recruitment',
  '/ecommerce-recruitment',
  '/real-estate-recruitment',
  '/tier-2-hiring-india',
  '/privacy-policy',
  '/terms-of-service',
  '/cookie-policy',
  '/disclaimer',
];

async function run() {
  const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  const { render } = await import(ssrBundlePath);

  for (const route of ROUTES) {
    const rendered = render(route);
    // Extract hoisted React 19 <title>, <meta>, <link>, and <script type="application/ld+json"> if emitted inside body
    const html = template.replace('<div id="root"></div>', `<div id="root">${rendered}</div>`);

    const targetPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.slice(1), 'index.html');

    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.writeFileSync(targetPath, html, 'utf8');
    console.log(`Prerendered ${route} -> ${path.relative(rootDir, targetPath)}`);
  }

  // Clean up temporary SSR build directory
  fs.rmSync(path.join(rootDir, 'dist-ssr'), { recursive: true, force: true });
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
