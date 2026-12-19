/// <reference types="vite/client" />

declare module '*.css';
declare module '*.scss';

// The moment of the build as an ISO 8601 string, defined in vite.config.ts.
declare const __BUILD_TIME__: string;
