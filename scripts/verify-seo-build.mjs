import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT_DIR = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PERMANENT_ORIGIN = 'https://michael-muriuki-portfolio.pages.dev';

const EXPECTED_INDEXABLE_ROUTES = [
  { file: 'index.html', url: `${PERMANENT_ORIGIN}/` },
  { file: 'portfolio.html', url: `${PERMANENT_ORIGIN}/portfolio` },
  { file: 'privacy-policy.html', url: `${PERMANENT_ORIGIN}/privacy-policy` },
  { file: 'terms-and-conditions.html', url: `${PERMANENT_ORIGIN}/terms-and-conditions` },
  { file: 'cookie-policy.html', url: `${PERMANENT_ORIGIN}/cookie-policy` },
];

const ALLOWED_EXTERNAL_VERCEL_HOSTS = new Set([
  'trading-journal-kappa-six.vercel.app',
  'polypharm-ade.vercel.app',
  'theopportunitybridge.vercel.app',
]);

const REQUIRED_DIST_ASSETS = [
  'favicon.ico',
  'favicon.svg',
  'favicon-48x48.png',
  'favicon-96x96.png',
  'favicon-192x192.png',
  'favicon-512x512.png',
  'pwa-maskable-192x192.png',
  'pwa-maskable-512x512.png',
  'apple-touch-icon.png',
  'site.webmanifest',
  'offline.html',
  'sw.js',
  'og-share.jpg',
  'theme-init.js',
  'assets/optimized/portrait-thumb.webp',
  'assets/optimized/portrait-frame.webp',
  'assets/photos/nairobi-skyline.jpg',
  'assets/photos/pharma-research-lab.jpg',
  'assets/photos/university-library.jpg',
  'assets/photos/software-workspace.jpg',
  'assets/photos/modern-architecture.jpg',
  'assets/photos/beyond-curiosity.jpg',
  'assets/photos/trading-workstation.jpg',
  'assets/photos/financial-markets-display.jpg',
  'assets/photos/gold-gcf-historical-chart.png',
  'assets/photos/landing-architecture.webp',
  'assets/photos/landing-architecture-mobile.webp',
  'assets/photos/landing-architecture.jpg',
  'assets/aistudio/1795952125785_35e909a1.jpg',
];

const failures = [];

function fail(message) {
  failures.push(message);
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('FAIL: dist/ directory does not exist. Run "npm run build" first.');
  process.exit(1);
}

const seenTitles = new Set();
const seenDescriptions = new Set();

// 1. Validate indexable HTML documents
for (const route of EXPECTED_INDEXABLE_ROUTES) {
  const filePath = path.join(DIST_DIR, route.file);
  if (!fs.existsSync(filePath)) {
    fail(`Missing built HTML file: dist/${route.file}`);
    continue;
  }

  const html = fs.readFileSync(filePath, 'utf-8');

  const canonicalMatches = [...html.matchAll(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["'][^>]*>/gi)];
  if (canonicalMatches.length !== 1) {
    fail(`dist/${route.file}: expected exactly 1 canonical tag, found ${canonicalMatches.length}`);
  } else if (canonicalMatches[0][1] !== route.url) {
    fail(`dist/${route.file}: canonical href "${canonicalMatches[0][1]}" !== "${route.url}"`);
  }

  const robotsMatch = html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i);
  if (!robotsMatch || !/index/i.test(robotsMatch[1]) || /noindex/i.test(robotsMatch[1])) {
    fail(`dist/${route.file}: robots meta is not indexable (${robotsMatch?.[1] ?? 'missing'})`);
  }

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch?.[1]?.trim() ?? '';
  if (!title) {
    fail(`dist/${route.file}: missing <title>`);
  } else if (seenTitles.has(title)) {
    fail(`dist/${route.file}: duplicate <title> "${title}"`);
  } else {
    seenTitles.add(title);
  }

  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
  const description = descMatch?.[1]?.trim() ?? '';
  if (!description) {
    fail(`dist/${route.file}: missing meta description`);
  } else if (seenDescriptions.has(description)) {
    fail(`dist/${route.file}: duplicate meta description "${description}"`);
  } else {
    seenDescriptions.add(description);
  }

  const ogUrlMatch = html.match(/<meta\s+property=["']og:url["']\s+content=["']([^"']+)["']/i);
  if (ogUrlMatch?.[1] !== route.url) {
    fail(`dist/${route.file}: og:url "${ogUrlMatch?.[1] ?? 'missing'}" !== "${route.url}"`);
  }

  const expectedOgImage = `${PERMANENT_ORIGIN}/assets/photos/software-workspace.jpg`;
  const ogImageMatches = [...html.matchAll(/<meta\s+property=["']og:image["']\s+content=["']([^"']+)["']/gi)];
  const twitterImageMatches = [...html.matchAll(/<meta\s+name=["']twitter:image["']\s+content=["']([^"']+)["']/gi)];
  if (ogImageMatches.length !== 1 || ogImageMatches[0][1] !== expectedOgImage) {
    fail(`dist/${route.file}: expected 1 og:image="${expectedOgImage}", found ${ogImageMatches.length} (${ogImageMatches[0]?.[1] ?? 'missing'})`);
  }
  if (twitterImageMatches.length !== 1 || twitterImageMatches[0][1] !== expectedOgImage) {
    fail(`dist/${route.file}: expected 1 twitter:image="${expectedOgImage}", found ${twitterImageMatches.length} (${twitterImageMatches[0]?.[1] ?? 'missing'})`);
  }

  const ldScripts = [...html.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (ldScripts.length === 0) {
    fail(`dist/${route.file}: missing JSON-LD structured data`);
  } else {
    for (const [idx, scriptMatch] of ldScripts.entries()) {
      try {
        JSON.parse(scriptMatch[1]);
      } catch (err) {
        fail(`dist/${route.file}: invalid JSON-LD block #${idx + 1}: ${err instanceof Error ? err.message : String(err)}`);
      }
    }
  }
}

// 2. Validate 404.html (must be noindex and have zero canonical links)
const notFoundPath = path.join(DIST_DIR, '404.html');
if (!fs.existsSync(notFoundPath)) {
  fail('Missing dist/404.html');
} else {
  const html404 = fs.readFileSync(notFoundPath, 'utf-8');
  const canonicals404 = html404.match(/<link\s+rel=["']canonical["']/gi) ?? [];
  if (canonicals404.length !== 0) {
    fail(`dist/404.html: must not include canonical tags (found ${canonicals404.length})`);
  }
  const robots404 = html404.match(/<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i)?.[1] ?? '';
  if (!/noindex/i.test(robots404) || !/nofollow/i.test(robots404)) {
    fail(`dist/404.html: robots meta must include "noindex, nofollow" (got "${robots404}")`);
  }
}

// 3. Validate sitemap.xml
const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  fail('Missing dist/sitemap.xml');
} else {
  const xml = fs.readFileSync(sitemapPath, 'utf-8');
  if (!xml.includes('<urlset') || !xml.includes('</urlset>')) {
    fail('dist/sitemap.xml: invalid <urlset> structure');
  }
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  if (locs.length !== EXPECTED_INDEXABLE_ROUTES.length) {
    fail(`dist/sitemap.xml: expected ${EXPECTED_INDEXABLE_ROUTES.length} <loc> entries, found ${locs.length}`);
  }
  const seenLocs = new Set();
  for (const loc of locs) {
    if (seenLocs.has(loc)) {
      fail(`dist/sitemap.xml: duplicate <loc> "${loc}"`);
    }
    seenLocs.add(loc);
    if (!loc.startsWith(`${PERMANENT_ORIGIN}/`)) {
      fail(`dist/sitemap.xml: non-canonical domain in <loc> "${loc}"`);
    }
    const pathname = loc.slice(PERMANENT_ORIGIN.length);
    const expectedDistFile = pathname === '/' ? 'index.html' : `${pathname.replace(/^\//, '')}.html`;
    if (!fs.existsSync(path.join(DIST_DIR, expectedDistFile))) {
      fail(`dist/sitemap.xml: <loc> "${loc}" has no matching dist/${expectedDistFile}`);
    }
  }
}

// 4. Validate robots.txt
const robotsTxtPath = path.join(DIST_DIR, 'robots.txt');
if (!fs.existsSync(robotsTxtPath)) {
  fail('Missing dist/robots.txt');
} else {
  const robotsTxt = fs.readFileSync(robotsTxtPath, 'utf-8');
  if (!robotsTxt.includes(`Sitemap: ${PERMANENT_ORIGIN}/sitemap.xml`)) {
    fail('dist/robots.txt: missing canonical Sitemap directive');
  }
  if (/Disallow:\s*\/(\s|$)/m.test(robotsTxt) || /Disallow:\s*\/assets/i.test(robotsTxt)) {
    fail('dist/robots.txt: unexpectedly blocks root or /assets/');
  }
}

// 5. Validate Cloudflare _headers and _redirects
const headersPath = path.join(DIST_DIR, '_headers');
if (!fs.existsSync(headersPath)) {
  fail('Missing dist/_headers');
} else {
  const headers = fs.readFileSync(headersPath, 'utf-8');
  for (const requiredHeader of [
    'Strict-Transport-Security:',
    'X-Content-Type-Options: nosniff',
    'Content-Security-Policy:',
    '/sw.js',
    '/site.webmanifest',
    '/offline.html',
  ]) {
    if (!headers.includes(requiredHeader)) {
      fail(`dist/_headers: missing "${requiredHeader}"`);
    }
  }
}

const redirectsPath = path.join(DIST_DIR, '_redirects');
if (fs.existsSync(redirectsPath)) {
  const redirects = fs.readFileSync(redirectsPath, 'utf-8');
  if (/^\s*\/\*\s+\/index\.html\s+200\b/m.test(redirects)) {
    fail('dist/_redirects: must not contain soft-404 catch-all "/* /index.html 200"');
  }
}

// 6. Verify required static & optimized image assets exist in dist/
for (const relPath of REQUIRED_DIST_ASSETS) {
  if (!fs.existsSync(path.join(DIST_DIR, relPath))) {
    fail(`Missing required asset in dist/: ${relPath}`);
  }
}

// 7. Scan built JS/HTML for unintended domains or secret patterns
const firebaseConfigPath = path.join(ROOT_DIR, 'firebase-applet-config.json');
const allowedPublicFirebaseApiKey = fs.existsSync(firebaseConfigPath)
  ? JSON.parse(fs.readFileSync(firebaseConfigPath, 'utf-8')).apiKey || ''
  : '';
const assetsJsDir = path.join(DIST_DIR, 'assets');
if (fs.existsSync(assetsJsDir)) {
  const jsFiles = fs.readdirSync(assetsJsDir).filter((f) => f.endsWith('.js'));
  for (const file of jsFiles) {
    const content = fs.readFileSync(path.join(assetsJsDir, file), 'utf-8');
    const scrubbed = allowedPublicFirebaseApiKey
      ? content.split(allowedPublicFirebaseApiKey).join('')
      : content;
    if (/AIza[0-9A-Za-z_-]{20,}|xkeysib-[0-9A-Za-z_-]+/.test(scrubbed)) {
      fail(`Potential credential leaked in dist/assets/${file}`);
    }
    const vercelUrls = content.match(/https?:\/\/[a-z0-9.-]+\.vercel\.app/gi) ?? [];
    for (const url of vercelUrls) {
      const host = new URL(url).hostname;
      if (!ALLOWED_EXTERNAL_VERCEL_HOSTS.has(host)) {
        fail(`Unexpected vercel.app domain in dist/assets/${file}: ${url}`);
      }
    }
  }
}

// 8. Validate PWA manifest & service worker security invariants
const manifestPath = path.join(DIST_DIR, 'site.webmanifest');
if (fs.existsSync(manifestPath)) {
  try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
    if (manifest.id !== '/') fail(`site.webmanifest: id must be "/" (got ${manifest.id})`);
    if (manifest.name !== 'Michael Muriuki') fail(`site.webmanifest: unexpected name "${manifest.name}"`);
    if (manifest.short_name !== 'Michael') fail(`site.webmanifest: unexpected short_name "${manifest.short_name}"`);
    if (manifest.display !== 'standalone') fail(`site.webmanifest: display must be "standalone"`);
    if (manifest.start_url !== '/' || manifest.scope !== '/') {
      fail('site.webmanifest: start_url and scope must be "/"');
    }
    const icons = Array.isArray(manifest.icons) ? manifest.icons : [];
    for (const [sizes, purpose] of [
      ['192x192', 'any'],
      ['512x512', 'any'],
      ['192x192', 'maskable'],
      ['512x512', 'maskable'],
    ]) {
      const match = icons.find((i) => i.sizes === sizes && i.purpose === purpose);
      if (!match) {
        fail(`site.webmanifest: missing ${sizes} icon with purpose "${purpose}"`);
      } else if (!fs.existsSync(path.join(DIST_DIR, match.src.replace(/^\//, '')))) {
        fail(`site.webmanifest: icon file missing in dist/: ${match.src}`);
      }
    }
  } catch (err) {
    fail(`dist/site.webmanifest: invalid JSON (${err instanceof Error ? err.message : String(err)})`);
  }
}

const swPath = path.join(DIST_DIR, 'sw.js');
if (fs.existsSync(swPath)) {
  const swContent = fs.readFileSync(swPath, 'utf-8');
  const precachedUrls = [...swContent.matchAll(/"url":"([^"]+)"|'url':'([^']+)'|url:"([^"]+)"/g)].map(
    (m) => m[1] || m[2] || m[3],
  );
  if (precachedUrls.length === 0) {
    fail('dist/sw.js: precache manifest is unexpectedly empty');
  }
  const forbidden = precachedUrls.filter((u) => /admin\.html|UpdatesAdminPage-|404\.html|assets\/aistudio\//i.test(u));
  if (forbidden.length > 0) {
    fail(`dist/sw.js: precache must not include sensitive or unused assets (${forbidden.join(', ')})`);
  }
  if (!precachedUrls.includes('offline.html')) {
    fail('dist/sw.js: precache manifest must include offline.html');
  }
  if (!precachedUrls.includes('site.webmanifest')) {
    fail('dist/sw.js: precache manifest must include site.webmanifest');
  }
}

if (failures.length > 0) {
  console.error('SEO & Build Verification FAILED:');
  for (const item of failures) {
    console.error(` - ${item}`);
  }
  process.exit(1);
}

console.log(
  `PASS: Verified ${EXPECTED_INDEXABLE_ROUTES.length} indexable HTML routes, 404.html (noindex, 0 canonical), sitemap.xml, robots.txt, _headers, _redirects, ${REQUIRED_DIST_ASSETS.length} assets, and bundle hygiene.`,
);
