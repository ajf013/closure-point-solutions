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
  '/bfsi-recruitment',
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
    const appMarker = '<div class="app">';
    const appIndex = rendered.indexOf(appMarker);

    let html = template;
    let bodyHtml = rendered;

    if (appIndex !== -1) {
      const hoistedHead = rendered.slice(0, appIndex);
      bodyHtml = rendered.slice(appIndex);
      html = html.replace(
        /\s*<!-- Default SEO Meta Tags[\s\S]*?<meta\s+name="twitter:image:alt"[^>]*\/>/,
        `\n  ${hoistedHead}`
      );
    }

    html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);

    const targetPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, `${route.slice(1)}.html`);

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
