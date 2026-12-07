import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const PERMANENT_ORIGIN = 'https://michael-muriuki-portfolio.pages.dev';

const ROUTE_SEO_ENTRIES = [
  {
    file: 'portfolio.html',
    canonicalUrl: `${PERMANENT_ORIGIN}/portfolio`,
    title: 'Portfolio of Michael Muriuki: Software Engineering, AI & Clinical Pharmacy',
    description:
      'Explore Michael Muriuki’s multidisciplinary portfolio featuring OpportunityBridge, Polypharm ADE clinical support, Michael’s Trading Journal, and applied AI workflows from Nairobi, Kenya.',
    ogType: 'profile',
  },
  {
    file: 'privacy-policy.html',
    canonicalUrl: `${PERMANENT_ORIGIN}/privacy-policy`,
    title: 'Privacy Policy: Michael Muriuki',
    description:
      'Privacy Policy for Michael Muriuki’s portfolio under the Kenya Data Protection Act, 2019, covering hosting, data handling, analytics readiness, and visitor rights.',
    ogType: 'website',
  },
  {
    file: 'terms-and-conditions.html',
    canonicalUrl: `${PERMANENT_ORIGIN}/terms-and-conditions`,
    title: 'Terms and Conditions: Michael Muriuki',
    description:
      'Terms and Conditions for Michael Muriuki’s portfolio website, covering permitted use, intellectual property, project demonstrations, and Kenyan governing law.',
    ogType: 'website',
  },
  {
    file: 'cookie-policy.html',
    canonicalUrl: `${PERMANENT_ORIGIN}/cookie-policy`,
    title: 'Cookie Policy: Michael Muriuki',
    description:
      'Cookie Policy explaining essential browser storage, consent-gated Google Analytics preparation, and privacy preference controls on Michael Muriuki’s portfolio.',
    ogType: 'website',
  },
];

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds, and emits per-route SEO HTML files for direct URLs.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const indexHtmlPath = path.join(distDir, 'index.html');
          if (fs.existsSync(indexHtmlPath)) {
            const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
            for (const entry of ROUTE_SEO_ENTRIES) {
              const titleText = escapeHtmlText(entry.title);
              const titleAttr = escapeHtmlAttr(entry.title);
              const descAttr = escapeHtmlAttr(entry.description);
              const canonicalAttr = escapeHtmlAttr(entry.canonicalUrl);

              const routeHtml = baseHtml
                .replace(/<title>[\s\S]*?<\/title>/i, `<title>${titleText}</title>`)
                .replace(
                  /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
                  `<link rel="canonical" href="${canonicalAttr}" />`,
                )
                .replace(
                  /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
                  `<meta name="description" content="${descAttr}" />`,
                )
                .replace(
                  /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
                  `<meta property="og:type" content="${entry.ogType}" />`,
                )
                .replace(
                  /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
                  `<meta property="og:url" content="${canonicalAttr}" />`,
                )
                .replace(
                  /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
                  `<meta property="og:title" content="${titleAttr}" />`,
                )
                .replace(
                  /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
                  `<meta property="og:description" content="${descAttr}" />`,
                )
                .replace(
                  /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
                  `<meta name="twitter:url" content="${canonicalAttr}" />`,
                )
                .replace(
                  /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
                  `<meta name="twitter:title" content="${titleAttr}" />`,
                )
                .replace(
                  /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
                  `<meta name="twitter:description" content="${descAttr}" />`,
                );

              fs.writeFileSync(path.join(distDir, entry.file), routeHtml, 'utf-8');
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes('node_modules/three')) return 'three';
            if (id.includes('node_modules/motion')) return 'motion';
            if (id.includes('node_modules/lucide-react')) return 'icons';
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
