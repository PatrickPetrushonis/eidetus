import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';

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
// of index.html, with that page's title, so GitHub Pages serves it with a 200 status. The copies
// are written only while the site is live, because the routes exist only then.
const spaPages = (pages: readonly { route: string; name: string }[]): Plugin => ({
  name: 'spa-pages',
  apply: 'build',
  closeBundle() {
    const index = readFileSync(resolve('dist/index.html'), 'utf8');
    copyFileSync(resolve('dist/index.html'), resolve('dist/404.html'));
    for (const page of pages) {
      const file = resolve('dist', page.route, 'index.html');
      mkdirSync(dirname(file), { recursive: true });
      const title = `<title>${SITE_NAME} - ${page.name}</title>`;
      writeFileSync(file, index.replace(/<title>[^<]*<\/title>/, () => title));
    }
  },
});

// https://vite.dev/config/
// __BUILD_TIME__ is the moment of the build (src/data/releases.ts compares release dates with it).
// Live when VITE_SITE_LIVE is 'true', as SITE_LIVE in src/utils/site.config.ts reads it.
export default defineConfig(({ mode }) => {
  const live = loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_LIVE === 'true';
  return {
    define: { __BUILD_TIME__: JSON.stringify(new Date().toISOString()) },
    plugins: [react(), spaPages(live ? PAGES : [])],
  };
});
