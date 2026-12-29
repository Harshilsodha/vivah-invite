import fs from 'node:fs';
import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/**
 * Reads `seo` values directly from src/config/wedding.ts at build time and
 * writes static Open Graph / Twitter meta tags into index.html so WhatsApp
 * link previews work (WhatsApp does not execute JavaScript).
 */
function weddingOgPlugin() {
  return {
    name: 'wedding-og-meta',
    transformIndexHtml(html: string) {
      const cfgPath = path.resolve(process.cwd(), 'src/config/wedding.ts');
      const src = fs.readFileSync(cfgPath, 'utf-8');
      const pick = (key: string, fallback: string) => {
        const match = src.match(new RegExp(`${key}:\\s*['"]([^'"]+)['"]`));
        return match ? match[1] : fallback;
      };

      const siteUrl = pick('siteUrl', '');
      const ogTitle = pick('ogTitle', 'Vivah Wedding Invitation');
      const ogDescription = pick('ogDescription', 'You are warmly invited.');
      const ogImagePath = pick('ogImage', './images/og-preview.jpg').replace(/^\.\//, '/');
      const ogImage =
        ogImagePath.startsWith('http') || !siteUrl
          ? ogImagePath
          : `${siteUrl.replace(/\/$/, '')}${ogImagePath.startsWith('/') ? '' : '/'}${ogImagePath}`;

      const tags = [
        `<meta property="og:type" content="website" />`,
        `<meta property="og:title" content="${ogTitle}" />`,
        `<meta property="og:description" content="${ogDescription}" />`,
        `<meta property="og:image" content="${ogImage}" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:title" content="${ogTitle}" />`,
        `<meta name="twitter:description" content="${ogDescription}" />`,
        `<meta name="twitter:image" content="${ogImage}" />`,
      ].join('\n    ');

      return html.replace('</head>', `    ${tags}\n  </head>`);
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), weddingOgPlugin()],
});
