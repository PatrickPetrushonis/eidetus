// Launch setting the site owns: the toolkit copies this file once and never overwrites it.
//
// SITE_LIVE is true when the build was given VITE_SITE_LIVE=true: the deploy workflow passes the
// repository variable SITE_LIVE, and .env.local does the same for npm run dev. While it is false
// the home page shows the under-construction notice, every other route shows the not-found page
// and the header has no menu. vite.config.ts reads the same variable to decide whether to write
// the per-route pages.
export const SITE_LIVE = import.meta.env.VITE_SITE_LIVE === 'false';
