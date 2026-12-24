/// <reference types="vite/client" />

declare module '*.css';
declare module '*.scss';

// The moment of the build as an ISO 8601 string, defined in vite.config.ts.
declare const __BUILD_TIME__: string;

// The launch flag: the string 'true' opens the site and anything else shows the
// under-construction notice. The deploy workflow sets it from the repository variable
// SITE_LIVE, and .env.local sets it for npm run dev.
interface ImportMetaEnv {
  readonly VITE_SITE_LIVE?: string;
}
