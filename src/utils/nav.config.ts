import type { NavItem } from '../components/Nav';
import { SITE_LIVE } from './site.config';

// Header menu entries the site owns: the toolkit copies this file once and never overwrites it.
// An empty list means no menu: Nav renders nothing.
//
// Each entry is a button with a kind, a label and an href, and may set primary to give it the
// primary look of the nav styles:
//   { kind: 'anchor', label: 'Story', href: '#story' }       an element of the home page
//   { kind: 'page', label: 'Contact', href: '/contact' }     a route of the site
//   { kind: 'external', label: 'Eidetus', href: 'https://www.eidetus.com' }   another site
const OPEN_NAV: readonly NavItem[] = [
  { kind: 'page', label: 'Affinities', href: '/affinities' },
  { kind: 'page', label: 'Quiz', href: '/affinities/quiz', primary: true },
];

// The menu shows OPEN_NAV once SITE_LIVE is on (utils/site.config.ts) and is empty before.
export const HEADER_NAV: readonly NavItem[] = SITE_LIVE ? OPEN_NAV : [];
