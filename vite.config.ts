import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

import { AFFINITIES } from './src/data/affinities.ts';
import { SITE_NAME } from './src/utils/layout.config.ts';

// The routes of the site besides the home page, each with the page name Layout puts in its title.
const PAGES: readonly { route: string; name: string }[] = [
  { route: 'affinities', name: 'The Affinities' },
  { route: 'affinities/quiz', name: 'Affinity Quiz' },
  ...AFFINITIES.map((affinity) => ({ route: `affinities/${affinity.slug}`, name: affinity.name })),
];

// GitHub Pages serves 404.html, with a 404 status, for a path that has no file. 404.html is a copy
// of index.html, so the app renders its not-found page there. Each route of PAGES gets its own copy
// of index.html, with that page's title, so GitHub Pages serves it with a 200 status.
const spaPages = (): Plugin => ({
  name: 'spa-pages',
  apply: 'build',
  closeBundle() {
    const index = readFileSync(resolve('dist/index.html'), 'utf8');
    copyFileSync(resolve('dist/index.html'), resolve('dist/404.html'));
    for (const page of PAGES) {
      const file = resolve('dist', page.route, 'index.html');
      mkdirSync(dirname(file), { recursive: true });
      const title = `<title>${SITE_NAME} - ${page.name}</title>`;
      writeFileSync(file, index.replace(/<title>[^<]*<\/title>/, () => title));
    }
  },
});

// https://vite.dev/config/
// __BUILD_TIME__ is the moment of the build (src/data/releases.ts compares release dates with it).
export default defineConfig({
  define: { __BUILD_TIME__: JSON.stringify(new Date().toISOString()) },
  plugins: [react(), spaPages()],
});
